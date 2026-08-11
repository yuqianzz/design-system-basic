import type { ShowcaseRecord } from '../types/showcase'

export const showcaseRows: ShowcaseRecord[] = [
  {
    id: 'refresh-homepage-copy',
    title: 'Refresh homepage copy',
    summary: 'Review the primary message and supporting content for the next release.',
    owner: 'Content team',
    category: 'content',
    status: 'in-progress',
    createdAt: '2026-02-10T09:00:00.000Z',
    targetDate: '2026-03-14T00:00:00.000Z',
    tags: ['Content', 'Review'],
  },
  {
    id: 'build-component-example',
    title: 'Build component example',
    summary: 'Create a documented example that demonstrates a reusable interaction pattern.',
    owner: 'Design system team',
    category: 'development',
    status: 'planned',
    createdAt: '2026-02-12T11:20:00.000Z',
    targetDate: '2026-03-21T00:00:00.000Z',
    tags: ['Components', 'Documentation'],
  },
  {
    id: 'test-navigation-labels',
    title: 'Test navigation labels',
    summary: 'Validate that navigation labels are clear, concise, and accessible.',
    owner: 'Research team',
    category: 'research',
    status: 'complete',
    createdAt: '2026-02-08T15:45:00.000Z',
    tags: ['Accessibility', 'Navigation'],
  },
]
