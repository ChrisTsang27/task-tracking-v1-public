'use client'

import React from 'react'
import { Button } from '@/components/ui/Button'
import type { TaskFilters as TaskFiltersType, TaskPriority, TaskStatus } from '@/types/task'
import { Search, Filter, X } from 'lucide-react'

interface TaskFiltersProps {
  filters: TaskFiltersType
  onFiltersChange: (filters: TaskFiltersType) => void
  onClearFilters: () => void
}

const PRIORITY_OPTIONS: { value: TaskPriority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'bg-gray-100 text-gray-700' },
  { value: 'medium', label: 'Medium', color: 'bg-blue-100 text-blue-700' },
  { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-700' },
  { value: 'urgent', label: 'Urgent', color: 'bg-red-100 text-red-700' }
]

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'review', label: 'Review' },
  { value: 'done', label: 'Done' }
]

export function TaskFilters({ filters, onFiltersChange, onClearFilters }: TaskFiltersProps) {
  const handleSearchChange = (search: string) => {
    onFiltersChange({ ...filters, search })
  }

  const handleStatusChange = (status: TaskStatus) => {
    const newStatuses = filters.status?.includes(status)
      ? filters.status.filter(s => s !== status)
      : [...(filters.status || []), status]
    
    onFiltersChange({ 
      ...filters, 
      status: newStatuses.length > 0 ? newStatuses : undefined 
    })
  }

  const handlePriorityChange = (priority: TaskPriority) => {
    const newPriorities = filters.priority?.includes(priority)
      ? filters.priority.filter(p => p !== priority)
      : [...(filters.priority || []), priority]
    
    onFiltersChange({ 
      ...filters, 
      priority: newPriorities.length > 0 ? newPriorities : undefined 
    })
  }

  const handleAssigneeChange = (assigneeId: string) => {
    onFiltersChange({ 
      ...filters, 
      assignee_id: assigneeId || undefined 
    })
  }

  const handleTagChange = (tag: string) => {
    const newTags = filters.tags?.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...(filters.tags || []), tag]
    
    onFiltersChange({ 
      ...filters, 
      tags: newTags.length > 0 ? newTags : undefined 
    })
  }

  const handleDueDateChange = (dueDateFilter: 'overdue' | 'today' | 'this_week' | 'this_month' | undefined) => {
    onFiltersChange({ ...filters, due_date: dueDateFilter })
  }

  const hasActiveFilters = !!
    (filters.search || 
     filters.status?.length || 
     filters.priority?.length || 
     filters.assignee_id || 
     filters.tags?.length || 
     filters.due_date)

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search || ''}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
      </div>

      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filters</span>
        </div>
        {hasActiveFilters && (
          <Button
            onClick={onClearFilters}
            variant="outline"
            size="sm"
            className="text-xs"
          >
            <X className="h-3 w-3 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      {/* Status Filter */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Status
        </label>
        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map(option => {
            const isSelected = filters.status?.includes(option.value)
            return (
              <button
                key={option.value}
                onClick={() => handleStatusChange(option.value)}
                className={`
                  px-3 py-1 text-xs rounded-full border transition-colors
                  ${isSelected 
                    ? 'bg-purple-100 border-purple-300 text-purple-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }
                `}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Priority Filter */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Priority
        </label>
        <div className="flex flex-wrap gap-2">
          {PRIORITY_OPTIONS.map(option => {
            const isSelected = filters.priority?.includes(option.value)
            return (
              <button
                key={option.value}
                onClick={() => handlePriorityChange(option.value)}
                className={`
                  px-3 py-1 text-xs rounded-full border transition-colors
                  ${isSelected 
                    ? option.color + ' border-current' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }
                `}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Due Date Filter */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Due Date
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'overdue', label: 'Overdue' },
            { value: 'today', label: 'Today' },
            { value: 'this_week', label: 'This Week' },
            { value: 'this_month', label: 'This Month' }
          ].map(option => {
            const isSelected = filters.due_date === option.value
            return (
              <button
                key={option.value}
                onClick={() => handleDueDateChange(isSelected ? undefined : option.value as any)}
                className={`
                  px-3 py-1 text-xs rounded-full border transition-colors
                  ${isSelected 
                    ? 'bg-purple-100 border-purple-300 text-purple-700' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }
                `}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Assignee Filter */}
      <div>
        <label htmlFor="assignee-filter" className="block text-xs font-medium text-gray-700 mb-2">
          Assignee
        </label>
        <select
          id="assignee-filter"
          value={filters.assignee_id || ''}
          onChange={(e) => handleAssigneeChange(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        >
          <option value="">All Assignees</option>
          <option value="me">Assigned to Me</option>
          <option value="unassigned">Unassigned</option>
          {/* TODO: Add dynamic user options when user management is implemented */}
        </select>
      </div>

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="pt-2 border-t border-gray-200">
          <div className="text-xs text-gray-500 mb-2">Active filters:</div>
          <div className="flex flex-wrap gap-1">
            {filters.search && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded">
                Search: "{filters.search}"
                <button
                  onClick={() => handleSearchChange('')}
                  className="hover:text-purple-900"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            
            {filters.status?.map(status => (
              <span key={status} className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded">
                {STATUS_OPTIONS.find(s => s.value === status)?.label}
                <button
                  onClick={() => handleStatusChange(status)}
                  className="hover:text-purple-900"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            
            {filters.priority?.map(priority => (
              <span key={priority} className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded">
                {PRIORITY_OPTIONS.find(p => p.value === priority)?.label}
                <button
                  onClick={() => handlePriorityChange(priority)}
                  className="hover:text-purple-900"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            
            {filters.due_date && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded">
                Due: {filters.due_date.replace('_', ' ')}
                <button
                  onClick={() => handleDueDateChange(undefined)}
                  className="hover:text-purple-900"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            
            {filters.assignee_id && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded">
                Assignee: {filters.assignee_id === 'me' ? 'Me' : filters.assignee_id === 'unassigned' ? 'Unassigned' : filters.assignee_id}
                <button
                  onClick={() => handleAssigneeChange('')}
                  className="hover:text-purple-900"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}