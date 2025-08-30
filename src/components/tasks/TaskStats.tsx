'use client'

import React from 'react'
import type { TaskStats as TaskStatsType } from '@/types/task'
import { CheckCircle, Clock, AlertTriangle, BarChart3, TrendingUp, Users } from 'lucide-react'

interface TaskStatsProps {
  stats: TaskStatsType
  className?: string
}

export function TaskStats({ stats, className = '' }: TaskStatsProps) {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0
  const overdueRate = stats.total > 0 ? Math.round((stats.overdue / stats.total) * 100) : 0
  
  const statCards = [
    {
      title: 'Total Tasks',
      value: stats.total,
      icon: BarChart3,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Completed',
      value: stats.completed,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      subtitle: `${completionRate}% completion rate`
    },
    {
      title: 'In Progress',
      value: stats.in_progress,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      title: 'Overdue',
      value: stats.overdue,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      subtitle: stats.overdue > 0 ? `${overdueRate}% of total tasks` : 'Great job!'
    }
  ]

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className={`
                p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md
                ${stat.bgColor} ${stat.borderColor}
              `}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  {stat.subtitle && (
                    <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
                  )}
                </div>
                <div className={`p-2 rounded-full ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Priority Breakdown */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Priority Breakdown</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{stats.by_priority.urgent}</div>
            <div className="text-sm text-gray-600">Urgent</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-red-500 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: stats.total > 0 ? `${(stats.by_priority.urgent / stats.total) * 100}%` : '0%' 
                }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.by_priority.high}</div>
            <div className="text-sm text-gray-600">High</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: stats.total > 0 ? `${(stats.by_priority.high / stats.total) * 100}%` : '0%' 
                }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.by_priority.medium}</div>
            <div className="text-sm text-gray-600">Medium</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: stats.total > 0 ? `${(stats.by_priority.medium / stats.total) * 100}%` : '0%' 
                }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-600">{stats.by_priority.low}</div>
            <div className="text-sm text-gray-600">Low</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-gray-500 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: stats.total > 0 ? `${(stats.by_priority.low / stats.total) * 100}%` : '0%' 
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-5 w-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Status Distribution</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">To Do</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{stats.by_status.todo}</span>
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gray-400 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: stats.total > 0 ? `${(stats.by_status.todo / stats.total) * 100}%` : '0%' 
                  }}
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">In Progress</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{stats.by_status.in_progress}</span>
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: stats.total > 0 ? `${(stats.by_status.in_progress / stats.total) * 100}%` : '0%' 
                  }}
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">Review</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{stats.by_status.review}</span>
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: stats.total > 0 ? `${(stats.by_status.review / stats.total) * 100}%` : '0%' 
                  }}
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">Done</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{stats.by_status.done}</span>
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: stats.total > 0 ? `${(stats.by_status.done / stats.total) * 100}%` : '0%' 
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      {(stats.total > 0) && (
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Users className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Performance Insights</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white/50 rounded-lg p-3">
              <div className="font-medium text-gray-700">Completion Rate</div>
              <div className={`text-lg font-bold ${
                completionRate >= 80 ? 'text-green-600' : 
                completionRate >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {completionRate}%
              </div>
              <div className="text-xs text-gray-500">
                {completionRate >= 80 ? 'Excellent!' : 
                 completionRate >= 60 ? 'Good progress' : 'Needs attention'}
              </div>
            </div>
            
            <div className="bg-white/50 rounded-lg p-3">
              <div className="font-medium text-gray-700">Overdue Tasks</div>
              <div className={`text-lg font-bold ${
                stats.overdue === 0 ? 'text-green-600' : 
                stats.overdue <= 2 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {stats.overdue}
              </div>
              <div className="text-xs text-gray-500">
                {stats.overdue === 0 ? 'All on track!' : 
                 stats.overdue <= 2 ? 'Minor delays' : 'Review priorities'}
              </div>
            </div>
            
            <div className="bg-white/50 rounded-lg p-3">
              <div className="font-medium text-gray-700">Active Tasks</div>
              <div className="text-lg font-bold text-blue-600">
                {stats.in_progress + stats.by_status.review}
              </div>
              <div className="text-xs text-gray-500">
                Currently in progress
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}