import type { StarlightRouteData } from '@astrojs/starlight/route-data'

export type SidebarEntry = StarlightRouteData['sidebar'][number]
export type SidebarGroup = Extract<SidebarEntry, { type: 'group' }>
export type SidebarLink = Extract<SidebarEntry, { type: 'link' }>

const GROUP_ICONS: Record<string, string> = {
  'Getting Started': 'rocket',
  'Building Your Library': 'books',
  'Browsing & Reading': 'open-book',
  'Your Reading': 'chart',
  'Comics & Manga': 'panels',
  Magazines: 'magazine',
  'AI Features': 'spark',
  Organizing: 'folder',
  'Library Tools': 'wrench',
  'Sync & Integrations': 'sync',
  Notifications: 'bell',
  'Admin & Security': 'shield',
  'Support & Legal': 'help',
}

export const groupIcon = (label: string) => GROUP_ICONS[label] ?? 'open-book'

export const linksIn = (entries: SidebarEntry[]): SidebarLink[] =>
  entries.flatMap((entry) => (entry.type === 'link' ? [entry] : linksIn(entry.entries)))

export const hasCurrent = (group: SidebarGroup) =>
  linksIn(group.entries).some((link) => link.isCurrent)

const isGroup = (entry: SidebarEntry): entry is SidebarGroup => entry.type === 'group'

export const currentGroup = (sidebar: SidebarEntry[]) => sidebar.filter(isGroup).find(hasCurrent)

const trimSlashes = (path: string) => path.replace(/^\/|\/$/g, '')

export function findPage(sidebar: SidebarEntry[], slug: string) {
  for (const group of sidebar.filter(isGroup)) {
    const link = linksIn(group.entries).find((entry) => trimSlashes(entry.href) === slug)
    if (link) return { link, group }
  }
}
