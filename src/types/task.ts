export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  assignee_id?: string
  assignee?: {
    id: string
    email: string
    firstName?: string
    lastName?: string
  }
  due_date?: string
  created_at: string
  updated_at: string
  created_by: string
  tags?: string[]
  estimated_hours?: number
  actual_hours?: number
}

export interface TaskColumn {
  id: TaskStatus
  title: string
  tasks: Task[]
  color: string
}

export interface TaskFilters {
  status?: TaskStatus[]
  priority?: TaskPriority[]
  assignee?: string[]
  tags?: string[]
  search?: string
}

export interface TaskStats {
  total: number
  todo: number
  in_progress: number
  review: number
  done: number
  overdue: number
}

export interface CreateTaskData {
  title: string
  description?: string
  priority: TaskPriority
  assignee_id?: string
  due_date?: string
  tags?: string[]
  estimated_hours?: number
}

export interface UpdateTaskData extends Partial<CreateTaskData> {
  status?: TaskStatus
  actual_hours?: number
}