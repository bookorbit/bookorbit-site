import { defineConfig } from 'astro/config'
import { unified } from '@astrojs/markdown-remark'
import starlight from '@astrojs/starlight'
import starlightImageZoom from 'starlight-image-zoom'
import starlightLinksValidator from 'starlight-links-validator'
import { rehypeTables } from './src/plugins/rehype-tables.mjs'
import { remarkMermaid } from './src/plugins/remark-mermaid.mjs'

export default defineConfig({
  site: 'https://bookorbit.app',
  // Released apps and store listings link to the old addresses.
  redirects: { '/privacy': '/ios/privacy/', '/support': '/ios/support/' },
  markdown: {
    processor: unified({ remarkPlugins: [remarkMermaid], rehypePlugins: [rehypeTables] }),
  },
  vite: {
    build: {
      // Astro targets esnext, which strips the -webkit- prefixes Safari still needs.
      cssTarget: ['chrome111', 'edge111', 'firefox128', 'safari16.4'],
    },
    optimizeDeps: {
      include: ['mermaid'],
    },
  },
  integrations: [
    starlight({
      title: 'BookOrbit',
      description: 'Documentation for the self-hosted library and reading platform.',
      favicon: '/favicon-96.png',
      editLink: {
        baseUrl: 'https://github.com/bookorbit/bookorbit-site/edit/main/',
      },
      lastUpdated: true,
      plugins: [starlightLinksValidator(), starlightImageZoom()],
      components: {
        Footer: './src/components/docs/Footer.astro',
        Header: './src/components/docs/Header.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        PageTitle: './src/components/docs/PageTitle.astro',
        Sidebar: './src/components/docs/Sidebar.astro',
        ThemeProvider: './src/components/docs/ThemeProvider.astro',
        TwoColumnContent: './src/components/docs/TwoColumnContent.astro',
      },
      customCss: ['./src/styles/theme.css', './src/styles/content.css'],
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'What is BookOrbit?', slug: 'what-is-bookorbit' },
            { label: 'A Day with BookOrbit', slug: 'my-workflow' },
            { label: 'Installation', slug: 'installation' },
            { label: 'Mobile Apps', slug: 'mobile-apps' },
            { label: 'Creating a Library', slug: 'creating-a-library' },
            { label: 'Adding Books', slug: 'adding-books' },
          ],
        },
        {
          label: 'Building Your Library',
          items: [
            { label: 'Library File Structure', slug: 'library-file-structure' },
            { label: 'Network Storage', slug: 'network-storage' },
            { label: 'Library Dock', slug: 'book-dock' },
            { label: 'Book Radar', slug: 'book-requests' },
            { label: 'Migration', slug: 'migration' },
          ],
        },
        {
          label: 'Browsing & Reading',
          items: [
            { label: 'Dashboard', slug: 'dashboard' },
            { label: 'Discover', slug: 'discover' },
            { label: 'Book Details & Viewer', slug: 'book-details' },
            { label: 'Table View', slug: 'table-view' },
            { label: 'Reader', slug: 'reader' },
            { label: 'Storyteller Read-Aloud', slug: 'storyteller-read-aloud' },
            { label: 'Creating a Read-Aloud', slug: 'creating-a-read-aloud' },
            { label: 'Annotations & Highlights', slug: 'annotations' },
            // {
            //   label: 'Reading Together',
            //   slug: 'reading-together',
            //   badge: { text: 'Not released', variant: 'caution' },
            // },
            { label: 'Display', slug: 'appearance' },
          ],
        },
        {
          label: 'Your Reading',
          items: [
            { label: 'Statistics', slug: 'your-reading/statistics' },
            { label: 'Reading Log & Timeline', slug: 'your-reading/reading-log' },
            { label: 'Achievements & Year in Review', slug: 'your-reading/achievements-and-year-in-review' },
          ],
        },
        {
          label: 'Comics & Manga',
          items: [
            { label: 'Comics in BookOrbit', slug: 'comics/overview' },
            { label: 'Setting Up a Comic Library', slug: 'comics/library-setup' },
            { label: 'Volumes, Chapters & Issues', slug: 'comics/numbering' },
            { label: 'Comic Metadata', slug: 'comics/metadata' },
            { label: 'Reading Comics', slug: 'comics/reading' },
            { label: 'Comic Fixes & Limits', slug: 'comics/troubleshooting' },
          ],
        },
        {
          label: 'Magazines',
          items: [
            { label: 'Magazines in BookOrbit', slug: 'magazines/overview' },
            { label: 'Setting Up a Magazine Library', slug: 'magazines/library-setup' },
            { label: 'Issue Dates', slug: 'magazines/issue-dates' },
            { label: 'Browsing & Reading Magazines', slug: 'magazines/browsing' },
            { label: 'Magazine Fixes & Limits', slug: 'magazines/troubleshooting' },
          ],
        },
        {
          label: 'Podcasts',
          items: [
            { label: 'Podcasts in BookOrbit', slug: 'podcasts/overview', badge: { text: 'Beta', variant: 'note' } },
            { label: 'Setting Up Podcasts', slug: 'podcasts/set-up' },
            { label: 'Adding & Following Shows', slug: 'podcasts/add-and-follow' },
            { label: 'Listening in the Browser', slug: 'podcasts/web' },
            { label: 'Listen on iPhone and iPad', slug: 'podcasts/iphone-and-ipad' },
            { label: 'Listen on Android', slug: 'podcasts/android' },
            { label: 'Text, Chapters, Summaries & Questions', slug: 'podcasts/app-text-and-ai' },
            { label: 'Watch, Car, Widget & Siri', slug: 'podcasts/watch-car-widget-siri' },
            { label: 'Podcast Storage & Feeds', slug: 'podcasts/storage-and-feeds' },
            { label: 'Transcripts, Chapters & AI', slug: 'podcasts/transcripts-chapters-ai' },
            { label: 'Transcripts on Your Own Machine', slug: 'podcasts/transcripts-own-machine' },
          ],
        },
        {
          label: 'AI Features',
          items: [
            { label: 'What is AI in BookOrbit?', slug: 'ai/overview' },
            { label: 'Setting Up AI', slug: 'ai/connect-a-provider' },
            { label: 'Story Guides', slug: 'ai/story-guides' },
            { label: 'Sharing Story Guides', slug: 'ai/share-story-guides' },
            { label: 'Constellations & Reading Help', slug: 'ai/ios' },
            { label: 'Photo Scans', slug: 'ai/photo-scans' },
          ],
        },
        {
          label: 'Organizing',
          items: [
            { label: 'Collections', slug: 'collections' },
            { label: 'Smart Scopes', slug: 'smart-scopes' },
            { label: 'Editions', slug: 'book-editions' },
            { label: 'Metadata', slug: 'metadata' },
            { label: 'External Providers', slug: 'external-metadata-providers' },
          ],
        },
        {
          label: 'Library Tools',
          items: [
            { label: 'Duplicate Books', slug: 'tools/duplicate-books' },
            { label: 'Renaming & Missing Files', slug: 'tools/renaming-and-missing-files' },
            { label: 'Names & Chapters', slug: 'tools/names-and-chapters' },
          ],
        },
        {
          label: 'Sync & Integrations',
          items: [
            { label: 'Kobo Sync', slug: 'kobo' },
            { label: 'KOReader Sync', slug: 'koreader' },
            { label: 'KOReader Plugin', slug: 'koreader-plugin' },
            { label: 'Hardcover Sync', slug: 'hardcover' },
            { label: 'OPDS', slug: 'opds' },
            { label: 'Email', slug: 'email' },
            { label: 'Kokoro Text-to-Speech', slug: 'text-to-speech' },
          ],
        },
        {
          label: 'Notifications',
          items: [
            { label: 'Notification Channels', slug: 'notifications/overview' },
            { label: 'Setting Up Each Service', slug: 'notifications/services' },
            { label: 'Alerts on This Device', slug: 'notifications/this-device' },
          ],
        },
        {
          label: 'Admin & Security',
          items: [
            { label: 'Users & Permissions', slug: 'users' },
            { label: 'API Keys', slug: 'api-keys' },
            { label: 'Backup & Restore', slug: 'backup-and-restore' },
            { label: 'Account Activity', slug: 'account-activity' },
            { label: 'OIDC / SSO', slug: 'oidc' },
            { label: 'Authentication Proxies', slug: 'auth-proxies' },
          ],
        },
        {
          label: 'Support & Legal',
          items: [
            { label: 'iOS Support', slug: 'ios/support' },
            { label: 'iOS Privacy Policy', slug: 'ios/privacy' },
            { label: 'Android Support', slug: 'android/support' },
            { label: 'Android Privacy Policy', slug: 'android/privacy' },
          ],
        },
      ],
    }),
  ],
})
