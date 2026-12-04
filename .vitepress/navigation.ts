import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

/** Maps `page.md` files and `folder/` subfolders to their labels; key order is menu order. */
export type Labels = Record<string, string>

/** A nav dropdown linking to the first page of each section it lists. */
export interface NavSections {
  text: string
  sections: string[]
}

/** Menu data, defined in menu.ts. */
export interface Menu {
  /** Top-level sections (`section/`) and their labels: folders, or groups. */
  sections: Labels
  /** Labels of folders, keyed by path from the docs root (a group's key lists its folders). */
  folders: Record<string, Labels>
  /** Groups of top-level folders that share one sidebar, in order. */
  groups: Record<string, string[]>
  /** Top nav: a dropdown of sections, or a hand-written nav item. */
  nav: (NavSections | DefaultTheme.NavItem)[]
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ignored = new Set(['node_modules', 'public', 'src'])

/** Turn a source path like `guides/docker/README.md` into a route like `/guides/docker/`. */
export function toLink(rel: string): string {
  return '/' + rel.replace(/(^|\/)README\.md$/, '$1').replace(/\.md$/, '')
}

function titleOf(file: string): string {
  const text = fs.readFileSync(file, 'utf8')
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const fmTitle = fm?.[1].match(/^title:\s*['"]?(.+?)['"]?\s*$/m)?.[1]
  if (fmTitle) return fmTitle
  const h1 = text.match(/^#\s+(.+)$/m)?.[1]
  return h1?.trim() ?? path.basename(file, '.md')
}

function firstLink(list: DefaultTheme.SidebarItem[]): string | undefined {
  for (const item of list) {
    if (item.link) return item.link
    const nested = item.items && firstLink(item.items)
    if (nested) return nested
  }
}

/** Build the theme's `nav` and `sidebar` from the menu data and the docs on disk. */
export function buildNavigation(menu: Menu): {
  nav: DefaultTheme.NavItem[]
  sidebar: DefaultTheme.SidebarMulti
} {
  const { groups } = menu
  const labels = (dir: string): Labels | undefined => (dir ? menu.folders[dir] : menu.sections)

  /** The group a top-level folder belongs to, if any. */
  const groupOf = (folder: string) => Object.keys(groups).find((g) => groups[g].includes(folder))

  /** Path of an entry of `dir`; a group's folders live at the root. */
  const join = (dir: string, entry: string) => (dir && !(dir in groups) ? `${dir}/${entry}` : entry)

  /** Entries of a folder (`x.md` / `x/`), configured ones first in their order, the rest alphabetically. */
  function entries(dir: string): string[] {
    const onDisk =
      dir in groups
        ? groups[dir].map((folder) => folder + '/')
        : [
            ...new Set(
              fs
                .readdirSync(path.join(root, dir), { withFileTypes: true })
                .filter((d) => !d.name.startsWith('.') && !ignored.has(d.name))
                .flatMap((d) => (d.isDirectory() ? [d.name + '/'] : d.name.endsWith('.md') ? [d.name] : []))
                // Root folders of a group are listed as the group.
                .map((e) => (dir === '' && groupOf(e.slice(0, -1)) ? groupOf(e.slice(0, -1)) + '/' : e)),
            ),
          ]
    const configured = Object.keys(labels(dir) ?? {}).filter((k) => onDisk.includes(k))
    const rest = onDisk.filter((k) => !configured.includes(k)).sort()
    return [...configured, ...rest]
  }

  function items(dir: string): DefaultTheme.SidebarItem[] {
    return entries(dir).map((entry) => {
      const rel = join(dir, entry)
      const label = labels(dir)?.[entry]
      if (entry.endsWith('/')) {
        const sub = rel.slice(0, -1)
        return { text: label ?? entry.slice(0, -1), collapsed: false, items: items(sub) }
      }
      return { text: label ?? titleOf(path.join(root, rel)), link: toLink(rel) }
    })
  }

  const sections = entries('').filter((e) => e.endsWith('/')).map((e) => e.slice(0, -1))

  const sidebar: DefaultTheme.SidebarMulti = Object.fromEntries(
    sections.flatMap((section) => {
      const bar = [{ text: menu.sections[`${section}/`] ?? section, items: items(section) }]
      return (groups[section] ?? [section]).map((folder) => [`/${folder}/`, bar])
    }),
  )

  const navPaths = menu.nav.flatMap((entry) => ('sections' in entry ? entry.sections : []))

  /** Label of a section, from its parent's (or group's) labels. */
  const labelOf = (section: string) => labels(groupOf(section) ?? '')?.[`${section}/`] ?? section

  /** Route pattern for a section, minus a group's folders listed elsewhere in the nav. */
  function matchOf(section: string): string {
    const folders = (groups[section] ?? [section]).filter((f) => f === section || !navPaths.includes(f))
    return folders.length > 1 ? `(?:${folders.join('|')})/` : `${folders[0]}/`
  }

  const nav = menu.nav.flatMap((entry): DefaultTheme.NavItem[] => {
    if (!('sections' in entry)) return [entry]
    const group = entry.sections.filter((s) => s in groups || fs.existsSync(path.join(root, s)))
    if (group.length === 0) return []
    return [
      {
        text: entry.text,
        activeMatch: `^/(${group.map(matchOf).join('|')})`,
        items: group.map((s) => ({
          text: labelOf(s),
          link: firstLink(items(s)) ?? `/${s}/`,
          activeMatch: `^/${matchOf(s)}`,
        })),
      },
    ]
  })

  return { nav, sidebar }
}
