'use client'

import React, { useState } from 'react'
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { TaskCard } from './TaskCard'
import { CreateTaskModal } from './CreateTaskModal'
import { useTasks } from '@/hooks/useTasks'
import type { Task, TaskStatus, TaskColumn } from '@/types/task'
import { Plus } from 'lucide-react'

const COLUMNS: TaskColumn[] = [
  {
    id: 'todo',
    title: 'To Do',
    tasks: [],
    color: 'bg-gray-100 border-gray-300'
  },
  {
    id: 'in_progress',
    title: 'In Progress',
    tasks: [],
    color: 'bg-blue-50 border-blue-300'
  },
  {
    id: 'review',
    title: 'Review',
    tasks: [],
    color: 'bg-yellow-50 border-yellow-300'
  },
  {
    id: 'done',
    title: 'Done',
    tasks: [],
    color: 'bg-green-50 border-green-300'
  }
]

interface KanbanBoardProps {
  tasks: Task[]
  onMoveTask: (taskId: string, newStatus: TaskStatus) => Promise<boolean>
  onUpdateTask: (taskId: string, updates: any) => Promise<Task | null>
  onDeleteTask: (taskId: string) => Promise<boolean>
  onCreateTask: (taskData: any) => Promise<Task | null>
}

export function KanbanBoard({ 
  tasks, 
  onMoveTask, 
  onUpdateTask, 
  onDeleteTask, 
  onCreateTask 
}: KanbanBoardProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedColumn, setSelectedColumn] = useState<TaskStatus>('todo')

  // Group tasks by status
  const columns = COLUMNS.map(column => ({
    ...column,
    tasks: tasks.filter(task => task.status === column.id)
  }))

  const handleDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result

    // If dropped outside a droppable area
    if (!destination) return

    // If dropped in the same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    // Move task to new status
    const newStatus = destination.droppableId as TaskStatus
    await onMoveTask(draggableId, newStatus)
  }

  const handleCreateTask = (columnId: TaskStatus) => {
    setSelectedColumn(columnId)
    setIsCreateModalOpen(true)
  }

  const handleTaskCreated = async (taskData: any) => {
    const newTask = await onCreateTask({
      ...taskData,
      status: selectedColumn
    })
    if (newTask) {
      setIsCreateModalOpen(false)
    }
  }

  return (
    <div className="h-full flex flex-col">
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col h-full">
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900">{column.title}</h3>
                  <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                    {column.tasks.length}
                  </span>
                </div>
                <Button
                  onClick={() => handleCreateTask(column.id)}
                  size="sm"
                  variant="outline"
                  className="p-1 h-8 w-8"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {/* Droppable Column */}
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`
                      flex-1 min-h-[200px] p-3 rounded-lg border-2 border-dashed transition-colors
                      ${snapshot.isDraggingOver 
                        ? 'border-blue-400 bg-blue-50' 
                        : column.color
                      }
                    `}
                  >
                    <div className="space-y-3">
                      {column.tasks.map((task, index) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`
                                transition-transform
                                ${snapshot.isDragging ? 'rotate-2 scale-105' : ''}
                              `}
                            >
                              <TaskCard
                                task={task}
                                onUpdate={(updates) => onUpdateTask(task.id, updates)}
                                onDelete={() => onDeleteTask(task.id)}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>

                    {/* Empty State */}
                    {column.tasks.length === 0 && (
                      <div className="flex flex-col items-center justify-center h-32 text-gray-400">
                        <div className="text-sm text-center">
                          <p>No tasks in {column.title.toLowerCase()}</p>
                          <Button
                            onClick={() => handleCreateTask(column.id)}
                            variant="ghost"
                            size="sm"
                            className="mt-2 text-gray-500 hover:text-gray-700"
                          >
                            <Plus className="h-4 w-4 mr-1" />
                            Add task
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

      {/* Create Task Modal */}
      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleTaskCreated}
        defaultStatus={selectedColumn}
      />
    </div>
  )
}