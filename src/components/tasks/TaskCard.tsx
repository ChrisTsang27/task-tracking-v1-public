'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EditTaskModal } from './EditTaskModal'
import type { Task, TaskPriority } from '@/types/task'
import { 
  Calendar, 
  Clock, 
  User, 
  MoreVertical, 
  Edit, 
  Trash2, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react'
import { formatDistanceToNow, isAfter, parseISO } from 'date-fns'

interface TaskCardProps {
  task: Task
  onUpdate: (updates: any) => Promise<Task | null>
  onDelete: () => Promise<boolean>
}

const PRIORITY_COLORS: Record<TaskPriority, string> = {
  low: 'bg-gray-100 text-gray-700 border-gray-200',
  medium: 'bg-blue-100 text-blue-700 border-blue-200',
  high: 'bg-orange-100 text-orange-700 border-orange-200',
  urgent: 'bg-red-100 text-red-700 border-red-200'
}

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent'
}

export function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [showActions, setShowActions] = useState(false)

  const isOverdue = task.due_date && 
    isAfter(new Date(), parseISO(task.due_date)) && 
    task.status !== 'done'

  const handleEdit = () => {
    setIsEditModalOpen(true)
    setShowActions(false)
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await onDelete()
    }
    setShowActions(false)
  }

  const handleTaskUpdated = async (updates: any) => {
    const result = await onUpdate(updates)
    if (result) {
      setIsEditModalOpen(false)
    }
  }

  return (
    <>
      <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer group relative">
        {/* Actions Menu */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="relative">
            <Button
              onClick={() => setShowActions(!showActions)}
              variant="ghost"
              size="sm"
              className="p-1 h-6 w-6"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
            
            {showActions && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-[120px]">
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Priority Badge */}
        <div className="flex items-center justify-between mb-3">
          <span className={`
            px-2 py-1 text-xs font-medium rounded-full border
            ${PRIORITY_COLORS[task.priority]}
          `}>
            {PRIORITY_LABELS[task.priority]}
          </span>
          
          {isOverdue && (
            <div className="flex items-center gap-1 text-red-500">
              <AlertCircle className="h-4 w-4" />
              <span className="text-xs font-medium">Overdue</span>
            </div>
          )}
        </div>

        {/* Task Title */}
        <h4 className="font-semibold text-gray-900 mb-2 pr-8">
          {task.title}
        </h4>

        {/* Task Description */}
        {task.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {task.description}
          </p>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {task.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-full"
              >
                {tag}
              </span>
            ))}
            {task.tags.length > 3 && (
              <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                +{task.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Task Meta Information */}
        <div className="space-y-2 text-xs text-gray-500">
          {/* Assignee */}
          {task.assignee && (
            <div className="flex items-center gap-2">
              <User className="h-3 w-3" />
              <span>
                {task.assignee.firstName && task.assignee.lastName
                  ? `${task.assignee.firstName} ${task.assignee.lastName}`
                  : task.assignee.email
                }
              </span>
            </div>
          )}

          {/* Due Date */}
          {task.due_date && (
            <div className={`flex items-center gap-2 ${
              isOverdue ? 'text-red-500' : 'text-gray-500'
            }`}>
              <Calendar className="h-3 w-3" />
              <span>
                Due {formatDistanceToNow(parseISO(task.due_date), { addSuffix: true })}
              </span>
            </div>
          )}

          {/* Time Tracking */}
          {(task.estimated_hours || task.actual_hours) && (
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3" />
              <span>
                {task.actual_hours ? `${task.actual_hours}h` : '0h'}
                {task.estimated_hours && ` / ${task.estimated_hours}h`}
              </span>
            </div>
          )}

          {/* Created Date */}
          <div className="flex items-center gap-2">
            <span>
              Created {formatDistanceToNow(parseISO(task.created_at), { addSuffix: true })}
            </span>
          </div>
        </div>

        {/* Status Indicator */}
        {task.status === 'done' && (
          <div className="flex items-center gap-1 mt-2 text-green-600">
            <CheckCircle2 className="h-4 w-4" />
            <span className="text-xs font-medium">Completed</span>
          </div>
        )}
      </Card>

      {/* Edit Task Modal */}
      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleTaskUpdated}
        task={task}
      />
    </>
  )
}