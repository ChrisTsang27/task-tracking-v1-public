'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuthContext } from '@/lib/auth-context'
import type { Task, TaskStatus, TaskFilters, CreateTaskData, UpdateTaskData, TaskStats } from '@/types/task'

export function useTasks(filters?: TaskFilters) {
  const { user } = useAuthContext()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch tasks from Supabase
  const fetchTasks = useCallback(async () => {
    if (!user) return

    try {
      setLoading(true)
      setError(null)

      let query = supabase
        .from('tasks')
        .select(`
          *,
          assignee:users(id, email, first_name, last_name)
        `)
        .order('created_at', { ascending: false })

      // Apply filters
      if (filters?.status?.length) {
        query = query.in('status', filters.status)
      }
      if (filters?.priority?.length) {
        query = query.in('priority', filters.priority)
      }
      if (filters?.assignee?.length) {
        query = query.in('assignee_id', filters.assignee)
      }
      if (filters?.search) {
        query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
      }

      const { data, error } = await query

      if (error) throw error

      // Transform data to match our Task interface
      const transformedTasks: Task[] = (data || []).map(task => ({
        ...task,
        assignee: task.assignee ? {
          id: task.assignee.id,
          email: task.assignee.email,
          firstName: task.assignee.first_name,
          lastName: task.assignee.last_name
        } : undefined
      }))

      setTasks(transformedTasks)
    } catch (err) {
      console.error('Error fetching tasks:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch tasks')
    } finally {
      setLoading(false)
    }
  }, [user, filters])

  // Create a new task
  const createTask = useCallback(async (taskData: CreateTaskData): Promise<Task | null> => {
    if (!user) return null

    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert({
          ...taskData,
          status: 'todo' as TaskStatus,
          created_by: user.id
        })
        .select(`
          *,
          assignee:users(id, email, first_name, last_name)
        `)
        .single()

      if (error) throw error

      const newTask: Task = {
        ...data,
        assignee: data.assignee ? {
          id: data.assignee.id,
          email: data.assignee.email,
          firstName: data.assignee.first_name,
          lastName: data.assignee.last_name
        } : undefined
      }

      setTasks(prev => [newTask, ...prev])
      return newTask
    } catch (err) {
      console.error('Error creating task:', err)
      setError(err instanceof Error ? err.message : 'Failed to create task')
      return null
    }
  }, [user])

  // Update a task
  const updateTask = useCallback(async (taskId: string, updates: UpdateTaskData): Promise<Task | null> => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', taskId)
        .select(`
          *,
          assignee:users(id, email, first_name, last_name)
        `)
        .single()

      if (error) throw error

      const updatedTask: Task = {
        ...data,
        assignee: data.assignee ? {
          id: data.assignee.id,
          email: data.assignee.email,
          firstName: data.assignee.first_name,
          lastName: data.assignee.last_name
        } : undefined
      }

      setTasks(prev => prev.map(task => task.id === taskId ? updatedTask : task))
      return updatedTask
    } catch (err) {
      console.error('Error updating task:', err)
      setError(err instanceof Error ? err.message : 'Failed to update task')
      return null
    }
  }, [])

  // Delete a task
  const deleteTask = useCallback(async (taskId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)

      if (error) throw error

      setTasks(prev => prev.filter(task => task.id !== taskId))
      return true
    } catch (err) {
      console.error('Error deleting task:', err)
      setError(err instanceof Error ? err.message : 'Failed to delete task')
      return false
    }
  }, [])

  // Move task to different status (for kanban board)
  const moveTask = useCallback(async (taskId: string, newStatus: TaskStatus): Promise<boolean> => {
    const result = await updateTask(taskId, { status: newStatus })
    return result !== null
  }, [updateTask])

  // Get task statistics
  const getTaskStats = useCallback((): TaskStats => {
    const now = new Date()
    return {
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'todo').length,
      in_progress: tasks.filter(t => t.status === 'in_progress').length,
      review: tasks.filter(t => t.status === 'review').length,
      done: tasks.filter(t => t.status === 'done').length,
      overdue: tasks.filter(t => t.due_date && new Date(t.due_date) < now && t.status !== 'done').length
    }
  }, [tasks])

  // Initial fetch
  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    refetch: fetchTasks,
    stats: getTaskStats()
  }
}

// Hook for managing task filters
export function useTaskFilters() {
  const [filters, setFilters] = useState<TaskFilters>({})

  const updateFilter = useCallback(<K extends keyof TaskFilters>(
    key: K,
    value: TaskFilters[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
  }, [])

  const hasActiveFilters = Object.values(filters).some(value => 
    Array.isArray(value) ? value.length > 0 : Boolean(value)
  )

  return {
    filters,
    updateFilter,
    clearFilters,
    hasActiveFilters
  }
}