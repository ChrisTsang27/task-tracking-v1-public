'use client';

import React from 'react';
import { Layout, Card, CardHeader, CardTitle, CardContent, Button } from '@/components';
import { DashboardStats } from '@/types';
import { useAuthContext, withAuth } from '@/lib/auth-context';
import Link from 'next/link';
import { ArrowRight, Plus, TrendingUp } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const { user, signOut } = useAuthContext();
  
  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Mock dashboard stats
  const stats: DashboardStats = {
    totalTasks: 24,
    completedTasks: 18,
    pendingTasks: 6,
    overdueTasks: 2,
    totalUsers: 12,
    totalAnnouncements: 5,
  };

  const statCards = [
    {
      title: 'Total Tasks',
      value: stats.totalTasks,
      icon: '📋',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Completed',
      value: stats.completedTasks,
      icon: '✅',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Pending',
      value: stats.pendingTasks,
      icon: '⏳',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      title: 'Overdue',
      value: stats.overdueTasks,
      icon: '🚨',
      color: 'from-red-500 to-pink-500',
    },
  ];

  const recentTasks = [
    {
      id: '1',
      title: 'Update user authentication system',
      status: 'in-progress',
      priority: 'high',
      assignee: 'Alice Johnson',
      dueDate: '2024-01-15',
    },
    {
      id: '2',
      title: 'Design new landing page',
      status: 'review',
      priority: 'medium',
      assignee: 'Bob Smith',
      dueDate: '2024-01-18',
    },
    {
      id: '3',
      title: 'Fix mobile responsiveness issues',
      status: 'todo',
      priority: 'urgent',
      assignee: 'Carol Davis',
      dueDate: '2024-01-12',
    },
  ];

  return (
    <Layout user={user}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {user?.user_metadata?.firstName || user?.email?.split('@')[0] || 'User'}! 👋
            </h1>
            <p className="text-white/70">
              Here's what's happening with your projects today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard/tasks">
              <Button variant="primary" size="lg">
                <Plus className="h-4 w-4 mr-2" />
                Create New Task
              </Button>
            </Link>
            <Button
              onClick={handleSignOut}
              variant="outline"
              size="sm"
              className="text-white border-white/20 hover:bg-white/10"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => (
            <Card key={index} variant="elevated" hover className="group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/70 text-sm font-medium">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-white mt-1">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-200`}>
                    {stat.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Link href="/dashboard/tasks">
            <Card variant="elevated" hover className="group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Task Management</h3>
                    <p className="text-white/70 text-sm">Manage your tasks with Kanban board</p>
                  </div>
                  <div className="text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/dashboard/announcements">
            <Card variant="elevated" hover className="group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Announcements</h3>
                    <p className="text-white/70 text-sm">View and manage announcements</p>
                  </div>
                  <div className="text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/dashboard/email">
            <Card variant="elevated" hover className="group cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Email Composer</h3>
                    <p className="text-white/70 text-sm">Send emails with drag & drop</p>
                  </div>
                  <div className="text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Tasks */}
          <div className="lg:col-span-2">
            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Tasks</CardTitle>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-white mb-1">
                          {task.title}
                        </h4>
                        <div className="flex items-center gap-4 text-sm text-white/70">
                          <span>Assigned to {task.assignee}</span>
                          <span>Due {task.dueDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.priority === 'urgent' ? 'bg-red-500/20 text-red-400' :
                          task.priority === 'high' ? 'bg-orange-500/20 text-orange-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {task.priority}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          task.status === 'in-progress' ? 'bg-blue-500/20 text-blue-400' :
                          task.status === 'review' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {task.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Announcements */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="primary" className="w-full justify-start">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Create Task
                  </Button>
                  <Button variant="secondary" className="w-full justify-start">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                    </svg>
                    New Announcement
                  </Button>
                  <Button variant="secondary" className="w-full justify-start">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Compose Email
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Announcements */}
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Recent Announcements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-white/5 rounded-lg">
                    <h5 className="font-medium text-white text-sm mb-1">
                      System Maintenance
                    </h5>
                    <p className="text-white/70 text-xs">
                      Scheduled for this weekend
                    </p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg">
                    <h5 className="font-medium text-white text-sm mb-1">
                      New Feature Release
                    </h5>
                    <p className="text-white/70 text-xs">
                      Enhanced task collaboration
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full">
                    View All Announcements
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default withAuth(DashboardPage);