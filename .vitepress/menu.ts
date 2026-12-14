import type { Menu } from './navigation'

/**
 * Site menu: top nav and sidebar entries. Logic lives in navigation.ts.
 *
 * Every label map lists `page.md` files and `folder/` subfolders: the key order
 * is the menu order. Any .md file or folder on disk that is not listed is still
 * shown, appended alphabetically, using its frontmatter `title` or first `# H1`.
 */
export default {
  /** Top-level sections: folders, or groups (see `groups`). */
  sections: {
    'user/': 'User',
    'features/': 'Features',
    'integrations/': 'Integrations',
  },

  /** Folders, keyed by their path from the docs root; a group's key lists its folders. */
  folders: {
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
  },

  /**
   * Groups: sidebar sections made of several top-level folders. The folders keep
   * their own URLs (`/account/signup`) but share one sidebar, listed under the
   * group's `sections` label in this order.
   */
  groups: {
    user: ['account', 'profile', 'settings'],
  },

  /**
   * Top nav, in order. An entry with `sections` is a dropdown linking to the
   * first page of each section it lists. A section is a top-level folder
   * (`features`), a group (`user`) or a folder of a group (`settings`); a group's
   * folder listed on its own leaves the group's active match. Any other entry is
   * a hand-written nav item.
   */
  nav: [
    { text: 'Guide', sections: ['user', 'features'] },
    { text: 'Reference', sections: ['integrations', 'settings'] },
    {
      text: 'Resources',
      items: [
        {
          text: 'Manuals',
          items: [
            { text: 'Docs', link: 'https://v5-docs.chevereto.com/' },
            { text: 'Admin manual', link: 'https://v5-admin.chevereto.com/' },
          ],
        },
        {
          text: 'Chevereto',
          items: [
            { text: 'Website', link: 'https://chevereto.com' },
            { text: 'Community', link: 'https://chevereto.com/community/' },
            { text: 'Links', link: 'https://v5-docs.chevereto.com/introduction/get-started/links' },
          ],
        },
      ],
    },
    {
      text: 'V5',
      items: [{ text: 'V4 user manual', link: 'https://v4-user.chevereto.com/' }],
    },
  ],
} satisfies Menu
