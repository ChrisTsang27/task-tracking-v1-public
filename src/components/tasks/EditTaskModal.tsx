'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import type { Task, TaskPriority, TaskStatus, UpdateTaskData } from '@/types/task'
import { X, Plus } from 'lucide-react'

interface EditTaskModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (updates: UpdateTaskData) => Promise<void>
  task: Task
}

const PRIORITY_OPTIONS: { value: TaskPriority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'text-gray-600' },
  { value: 'medium', label: 'Medium', color: 'text-blue-600' },
  { value: 'high', label: 'High', color: 'text-orange-600' },
  { value: 'urgent', label: 'Urgent', color: 'text-red-600' }
]

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'review', label: 'Review' },
  { value: 'done', label: 'Done' }
]

export function EditTaskModal({ isOpen, onClose, onSubmit, task }: EditTaskModalProps) {
  const [formData, setFormData] = useState<UpdateTaskData>({
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    assignee_id: '',
    due_date: '',
    tags: [],
    estimated_hours: undefined,
    actual_hours: undefined
  })
  const [tagInput, setTagInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Initialize form data when task changes
  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        status: task.status,
        assignee_id: task.assignee_id || '',
        due_date: task.due_date ? task.due_date.slice(0, 16) : '', // Format for datetime-local
        tags: task.tags || [],
        estimated_hours: task.estimated_hours,
        actual_hours: task.actual_hours
      })
    }
  }, [task])

  const handleInputChange = (field: keyof UpdateTaskData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...(prev.tags || []), tagInput.trim()]
      }))
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags?.filter(tag => tag !== tagToRemove) || []
    }))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTag()
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.title?.trim()) {
      newErrors.title = 'Title is required'
    }

    if (formData.estimated_hours && formData.estimated_hours <= 0) {
      newErrors.estimated_hours = 'Estimated hours must be greater than 0'
    }

    if (formData.actual_hours && formData.actual_hours < 0) {
      newErrors.actual_hours = 'Actual hours cannot be negative'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      // Only send changed fields
      const updates: UpdateTaskData = {}
      
      if (formData.title?.trim() !== task.title) {
        updates.title = formData.title?.trim()
      }
      
      if (formData.description?.trim() !== (task.description || '')) {
        updates.description = formData.description?.trim() || undefined
      }
      
      if (formData.priority !== task.priority) {
        updates.priority = formData.priority
      }
      
      if (formData.status !== task.status) {
        updates.status = formData.status
      }
      
      if (formData.assignee_id !== (task.assignee_id || '')) {
        updates.assignee_id = formData.assignee_id || undefined
      }
      
      const formDueDate = formData.due_date ? new Date(formData.due_date).toISOString() : ''
      const taskDueDate = task.due_date || ''
      if (formDueDate !== taskDueDate) {
        updates.due_date = formData.due_date || undefined
      }
      
      const formTags = JSON.stringify(formData.tags || [])
      const taskTags = JSON.stringify(task.tags || [])
      if (formTags !== taskTags) {
        updates.tags = formData.tags?.length ? formData.tags : undefined
      }
      
      if (formData.estimated_hours !== task.estimated_hours) {
        updates.estimated_hours = formData.estimated_hours || undefined
      }
      
      if (formData.actual_hours !== task.actual_hours) {
        updates.actual_hours = formData.actual_hours || undefined
      }

      // Only submit if there are actual changes
      if (Object.keys(updates).length > 0) {
        await onSubmit(updates)
      }
      
      setErrors({})
    } catch (error) {
      console.error('Error updating task:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    if (!isSubmitting) {
      onClose()
      setTagInput('')
      setErrors({})
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Edit Task">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title *
          </label>
          <input
            type="text"
            id="title"
            value={formData.title || ''}
            onChange={(e) => handleInputChange('title', e.target.value)}
            className={`
              w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500
              ${errors.title ? 'border-red-300' : 'border-gray-300'}
            `}
            placeholder="Enter task title"
            disabled={isSubmitting}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            id="description"
            value={formData.description || ''}
            onChange={(e) => handleInputChange('description', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            placeholder="Enter task description"
            disabled={isSubmitting}
          />
        </div>

        {/* Status and Priority */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              id="status"
              value={formData.status}
              onChange={(e) => handleInputChange('status', e.target.value as TaskStatus)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              disabled={isSubmitting}
            >
              {STATUS_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
              Priority
            </label>
            <select
              id="priority"
              value={formData.priority}
              onChange={(e) => handleInputChange('priority', e.target.value as TaskPriority)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              disabled={isSubmitting}
            >
              {PRIORITY_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label htmlFor="due_date" className="block text-sm font-medium text-gray-700 mb-2">
            Due Date
          </label>
          <input
            type="datetime-local"
            id="due_date"
            value={formData.due_date || ''}
            onChange={(e) => handleInputChange('due_date', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            disabled={isSubmitting}
          />
        </div>

        {/* Time Tracking */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="estimated_hours" className="block text-sm font-medium text-gray-700 mb-2">
              Estimated Hours
            </label>
            <input
              type="number"
              id="estimated_hours"
              value={formData.estimated_hours || ''}
              onChange={(e) => handleInputChange('estimated_hours', e.target.value ? parseFloat(e.target.value) : undefined)}
              min="0"
              step="0.5"
              className={`
                w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                ${errors.estimated_hours ? 'border-red-300' : 'border-gray-300'}
              `}
              placeholder="0"
              disabled={isSubmitting}
            />
            {errors.estimated_hours && (
              <p className="mt-1 text-sm text-red-600">{errors.estimated_hours}</p>
            )}
          </div>

          <div>
            <label htmlFor="actual_hours" className="block text-sm font-medium text-gray-700 mb-2">
              Actual Hours
            </label>
            <input
              type="number"
              id="actual_hours"
              value={formData.actual_hours || ''}
              onChange={(e) => handleInputChange('actual_hours', e.target.value ? parseFloat(e.target.value) : undefined)}
              min="0"
              step="0.5"
              className={`
                w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                ${errors.actual_hours ? 'border-red-300' : 'border-gray-300'}
              `}
              placeholder="0"
              disabled={isSubmitting}
            />
            {errors.actual_hours && (
              <p className="mt-1 text-sm text-red-600">{errors.actual_hours}</p>
            )}
          </div>
        </div>

        {/* Tags */}
        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
            Tags
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Add a tag"
              disabled={isSubmitting}
            />
            <Button
              type="button"
              onClick={handleAddTag}
              variant="outline"
              size="sm"
              disabled={!tagInput.trim() || isSubmitting}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          {formData.tags && formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-700 text-sm rounded-full"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-purple-900"
                    disabled={isSubmitting}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button
            type="button"
            onClick={handleClose}
            variant="outline"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="min-w-[100px]"
          >
            {isSubmitting ? 'Updating...' : 'Update Task'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}