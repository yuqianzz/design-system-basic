export type ShowcaseCategory = 'design' | 'content' | 'development' | 'research'

export type ShowcaseStatus = 'planned' | 'in-progress' | 'complete'

export interface ShowcaseRecord {
  id: string
  title: string
  summary: string
  owner: string
  category: ShowcaseCategory
  status: ShowcaseStatus
  createdAt: string
  targetDate?: string
  tags: string[]
}
