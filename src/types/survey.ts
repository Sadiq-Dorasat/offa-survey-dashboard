export interface SurveyQuestion {
  id: string
  text: string
  type: 'single-select' | 'multi-select' | 'likert' | 'scale' | 'text'
  options?: { value: string; label: string }[]
  columns?: string[] // For multi-select questions
}

export interface SurveyData {
  [key: string]: string | number
}

export interface FilterState {
  [questionId: string]: string[]
}

export interface ChartData {
  label: string
  value: number
  count: number
  percentage: number
}

export interface QuestionSection {
  id: string
  title: string
  questions: SurveyQuestion[]
}

export interface SurveyMetadata {
  totalN: number
  filteredN: number
  fieldworkStart: string
  fieldworkEnd: string
  activeFilters: FilterState
}

export interface ExportOptions {
  format: 'png' | 'csv'
  questionId?: string
  includeFullDataset?: boolean
}
