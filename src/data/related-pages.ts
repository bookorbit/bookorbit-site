/**
 * Pages to suggest at the end of each docs page, by slug. The card text comes
 * from the target page itself. Pages without an entry show no cards. Pick pages
 * other than the previous and next ones, which are already linked below the cards.
 */
export const relatedPages: Record<string, [string, string]> = {
  installation: ['creating-a-library', 'adding-books'],
  'mobile-apps': ['ai/ios', 'text-to-speech'],
  'creating-a-library': ['library-file-structure', 'metadata'],
  'adding-books': ['book-dock', 'metadata'],

  'library-file-structure': ['tools/renaming-and-missing-files', 'comics/library-setup'],
  'network-storage': ['backup-and-restore', 'creating-a-library'],
  'book-dock': ['metadata', 'library-file-structure'],
  'book-requests': ['discover', 'metadata'],
  migration: ['tools/duplicate-books', 'users'],

  dashboard: ['your-reading/statistics', 'appearance'],
  discover: ['book-requests', 'metadata'],
  'book-details': ['reader', 'book-editions'],
  'table-view': ['smart-scopes', 'tools/names-and-chapters'],
  reader: ['annotations', 'text-to-speech'],
  'storyteller-read-aloud': ['mobile-apps', 'text-to-speech'],
  'creating-a-read-aloud': ['mobile-apps', 'text-to-speech'],
  annotations: ['koreader', 'reader'],
  appearance: ['dashboard', 'table-view'],

  'your-reading/reading-log': ['hardcover', 'koreader-plugin'],
  'your-reading/achievements-and-year-in-review': ['your-reading/statistics', 'dashboard'],

  'comics/overview': ['comics/reading', 'comics/metadata'],
  'comics/library-setup': ['comics/metadata', 'library-file-structure'],
  'comics/numbering': ['comics/troubleshooting', 'comics/reading'],
  'comics/metadata': ['external-metadata-providers', 'metadata'],
  'comics/reading': ['mobile-apps', 'reader'],
  'comics/troubleshooting': ['comics/library-setup', 'comics/numbering'],

  'magazines/overview': ['magazines/browsing', 'magazines/issue-dates'],
  'magazines/library-setup': ['adding-books', 'magazines/browsing'],
  'magazines/issue-dates': ['magazines/troubleshooting', 'magazines/overview'],
  'magazines/browsing': ['mobile-apps', 'magazines/library-setup'],
  'magazines/troubleshooting': ['magazines/library-setup', 'magazines/issue-dates'],

  'ai/overview': ['ai/story-guides', 'ai/ios'],
  'ai/connect-a-provider': ['ai/ios', 'ai/photo-scans'],
  'ai/story-guides': ['ai/ios', 'reader'],
  'ai/share-story-guides': ['users', 'ai/overview'],
  'ai/ios': ['mobile-apps', 'ai/story-guides'],
  'ai/photo-scans': ['mobile-apps', 'adding-books'],

  collections: ['kobo', 'table-view'],
  'smart-scopes': ['table-view', 'dashboard'],
  'book-editions': ['tools/duplicate-books', 'book-details'],
  metadata: ['tools/names-and-chapters', 'comics/metadata'],
  'external-metadata-providers': ['comics/metadata', 'book-dock'],

  'tools/duplicate-books': ['book-editions', 'migration'],
  'tools/renaming-and-missing-files': ['library-file-structure', 'network-storage'],
  'tools/names-and-chapters': ['metadata', 'tools/duplicate-books'],

  kobo: ['collections', 'auth-proxies'],
  koreader: ['annotations', 'your-reading/reading-log'],
  'koreader-plugin': ['opds', 'your-reading/reading-log'],
  hardcover: ['your-reading/reading-log', 'your-reading/statistics'],
  opds: ['koreader-plugin', 'auth-proxies'],
  email: ['users', 'book-details'],
  'text-to-speech': ['reader', 'creating-a-read-aloud'],

  users: ['oidc', 'account-activity'],
  'api-keys': ['account-activity', 'oidc'],
  'backup-and-restore': ['installation', 'migration'],
  oidc: ['users', 'api-keys'],
  'auth-proxies': ['kobo', 'opds'],
}
