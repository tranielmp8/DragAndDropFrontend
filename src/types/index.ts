export interface Todo {
  id: string
  title: string
  description: string
  status: 'todo' | 'in_progress' | 'complete'
  created_at: string
}

export interface Column {
  id: ColumnId
  label: string
  accent: string
}

export type ColumnId = 'todo' | 'in_progress' | 'complete'
