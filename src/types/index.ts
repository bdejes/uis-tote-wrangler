export type Shift = 'FHN' | 'BHN' | 'FHD' | 'BHD'

export interface ChecklistItem {
  id: string
  text: string
}

export interface ChecklistSection {
  id: string
  title: string
  items: ChecklistItem[]
}

export interface Observation {
  id: string
  timestamp: string
  date: string
  shift: Shift
  observerLogin: string
  station: string
  aaLogin: string
  responses: Record<string, boolean>
  sectionScores: Record<string, { pass: number; total: number }>
  totalPass: number
  totalFail: number
  totalItems: number
  compliancePct: number
}

export type Screen = 'home' | 'info' | 'checklist' | 'summary' | 'done' | 'history'
