import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

/**
 * Sidebar structure (replaces the old naming.php + sorting.php files).
 *
 * Keys are folder paths relative to the docs root. Each `items` object maps a
 * file (`page.md`) or subfolder (`folder/`) to its sidebar label, and the key
 * order is the sidebar order.
 *
 * Any .md file or folder that exists on disk but is not listed here is still
 * shown, appended alphabetically, using its frontmatter `title` or first `# H1`.
 */
export const structure: Record<string, Record<string, string>> = {
  '': {
    'user/': 'User',
    'features/': 'Features',
    'integrations/': 'Integrations',
  },

  user: {
    'account/': 'Account',
    'profile/': 'Profile',
    'settings/': 'Settings',
  },
  account: {
    'signup.md': 'Create account',
    'login.md': 'Sign in',
    'password-forgot.md': 'Forgot password?',
  },
  profile: {
    'user-profile.md': 'User Profile',
    'notifications.md': 'Notifications',
    'color-palette.md': 'Color Palette',
    'albums.md': 'Albums',
    'liked.md': 'Liked',
    'following.md': 'Following',
    'followers.md': 'Followers',
  },
  settings: {
    'account.md': 'Account',
    'profile.md': 'Profile',
    'password.md': 'Password',
    'security.md': 'Security',
    'api.md': 'API',
  },

  features: {
    'upload/': 'Upload',
    'explore/': 'Explore',
    'search/': 'Search',
    'listings/': 'Listings',
    'content/': 'Content',
  },
  'features/upload': {
    'local.md': 'Upload local',
    'url.md': 'Upload URL',
    'formats.md': 'Formats',
  },
  'features/explore': {
    'menu.md': 'Explore Menu',
    'discovery.md': 'Discovery',
    'categories.md': 'Categories',
    'tags.md': 'Tags',
    'random.md': 'Random Mode',
  },
  'features/search': {
    'basic.md': 'Basic search',
    'advanced.md': 'Advanced search',
  },
  'features/listings': {
    'content.md': 'Content Listings',
    'viewer.md': 'Viewer',
    'editing.md': 'Editing',
    'actions.md': 'Actions',
  },

  integrations: {
    'README.md': 'Overview',
    'sharex.md': 'ShareX',
    'pup.md': 'PUP',
    'upgit.md': 'upgit',
    'chupo.md': 'chupo',
    'shutter.md': 'Shutter',
    'chedis.md': 'Chedis',
    'telegram-bot.md': 'Telegram Bot',
  },
}

/**
 * Groups: sidebar sections made of several top-level folders. The folders keep
 * their own URLs (`/account/signup`) but share one sidebar, listed under the
 * group's `structure['']` label in this order.
 */
export const groups: Record<string, string[]> = {
  user: ['account', 'profile', 'settings'],
}

/**
 * Nav dropdowns and the sections each one holds, in order. A section is a
 * top-level folder (`features`), a group (`user`) or a folder of a group
 * (`settings`); a group's folder listed on its own leaves the group's active match.
 */
export const navGroups: Record<string, string[]> = {
  Guide: ['user', 'features'],
  Reference: ['integrations', 'settings'],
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
  const configured = Object.keys(structure[dir] ?? {}).filter((k) => onDisk.includes(k))
  const rest = onDisk.filter((k) => !configured.includes(k)).sort()
  return [...configured, ...rest]
}

function items(dir: string): DefaultTheme.SidebarItem[] {
  return entries(dir).map((entry) => {
    const rel = join(dir, entry)
    const label = structure[dir]?.[entry]
    if (entry.endsWith('/')) {
      const sub = rel.slice(0, -1)
      return { text: label ?? entry.slice(0, -1), collapsed: false, items: items(sub) }
    }
    return { text: label ?? titleOf(path.join(root, rel)), link: toLink(rel) }
  })
}

function firstLink(list: DefaultTheme.SidebarItem[]): string | undefined {
  for (const item of list) {
    if (item.link) return item.link
    const nested = item.items && firstLink(item.items)
    if (nested) return nested
  }
}

const sections = entries('').filter((e) => e.endsWith('/')).map((e) => e.slice(0, -1))

export const sidebar: DefaultTheme.SidebarMulti = Object.fromEntries(
  sections.flatMap((section) => {
    const bar = [{ text: structure[''][`${section}/`] ?? section, items: items(section) }]
    return (groups[section] ?? [section]).map((folder) => [`/${folder}/`, bar])
  }),
)

const navPaths = Object.values(navGroups).flat()

/** Label of a section, from its parent's (or group's) `structure` entry. */
function labelOf(section: string): string {
  return structure[groupOf(section) ?? '']?.[`${section}/`] ?? section
}

/** Route pattern for a section, minus a group's folders listed elsewhere in the nav. */
function matchOf(section: string): string {
  const folders = (groups[section] ?? [section]).filter((f) => f === section || !navPaths.includes(f))
  return folders.length > 1 ? `(?:${folders.join('|')})/` : `${folders[0]}/`
}

export const nav: DefaultTheme.NavItem[] = Object.entries(navGroups)
  .map(([text, group]) => ({
    text,
    group: group.filter((s) => s in groups || fs.existsSync(path.join(root, s))),
  }))
  .filter(({ group }) => group.length > 0)
  .map(({ text, group }) => ({
    text,
    activeMatch: `^/(${group.map(matchOf).join('|')})`,
    items: group.map((s) => ({
      text: labelOf(s),
      link: firstLink(items(s)) ?? `/${s}/`,
      activeMatch: `^/${matchOf(s)}`,
    })),
  }))
