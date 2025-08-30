'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  FileText,
  Eye,
  CheckCircle,
  Clock,
  Archive,
  AlertTriangle,
  TrendingUp,
  Users,
  Calendar,
  Activity,
} from 'lucide-react';
import { AnnouncementStats as Stats } from '@/types/announcement';

interface AnnouncementStatsProps {
  stats: Stats;
}

const COLORS = {
  general: '#3B82F6',
  urgent: '#EF4444',
  maintenance: '#F97316',
  event: '#10B981',
  policy: '#8B5CF6',
  celebration: '#EC4899',
};

const PRIORITY_COLORS = {
  low: '#6B7280',
  medium: '#F59E0B',
  high: '#F97316',
  critical: '#EF4444',
};

export function AnnouncementStats({ stats }: AnnouncementStatsProps) {
  const overviewStats = [
    {
      title: 'Total Announcements',
      value: stats.total,
      icon: <FileText className="h-5 w-5" />,
      color: 'from-blue-500 to-blue-600',
      change: `+${stats.recentActivity.created} this week`,
    },
    {
      title: 'Published',
      value: stats.published,
      icon: <CheckCircle className="h-5 w-5" />,
      color: 'from-green-500 to-green-600',
      change: `+${stats.recentActivity.published} this week`,
    },
    {
      title: 'Total Views',
      value: stats.totalViews.toLocaleString(),
      icon: <Eye className="h-5 w-5" />,
      color: 'from-purple-500 to-purple-600',
      change: `${stats.averageViews} avg per announcement`,
    },
    {
      title: 'Draft',
      value: stats.draft,
      icon: <Clock className="h-5 w-5" />,
      color: 'from-yellow-500 to-yellow-600',
      change: 'Pending publication',
    },
  ];

  const typeData = Object.entries(stats.byType).map(([type, count]) => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    value: count,
    color: COLORS[type as keyof typeof COLORS],
  }));

  const priorityData = Object.entries(stats.byPriority).map(([priority, count]) => ({
    name: priority.charAt(0).toUpperCase() + priority.slice(1),
    value: count,
    color: PRIORITY_COLORS[priority as keyof typeof PRIORITY_COLORS],
  }));

  const statusData = [
    { name: 'Published', value: stats.published, color: '#10B981' },
    { name: 'Draft', value: stats.draft, color: '#F59E0B' },
    { name: 'Archived', value: stats.archived, color: '#6B7280' },
    { name: 'Expired', value: stats.expired, color: '#EF4444' },
  ].filter(item => item.value > 0);

  const activityData = [
    { name: 'Created', value: stats.recentActivity.created },
    { name: 'Updated', value: stats.recentActivity.updated },
    { name: 'Published', value: stats.recentActivity.published },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat, index) => (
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
                  <p className="text-white/60 text-xs mt-1">
                    {stat.change}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200`}>
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Type Distribution */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5" />
              Announcements by Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={typeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="name" 
                  stroke="#9CA3AF"
                  fontSize={12}
                />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
                <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {statusData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm text-white/70">
                    {entry.name} ({entry.value})
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority Breakdown */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Priority Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {priorityData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-white/80">{item.name}</span>
                  </div>
                  <Badge variant="outline" className="bg-white/5">
                    {item.value}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recent Activity (7 days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activityData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <span className="text-sm text-white/80">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${Math.min((item.value / Math.max(...activityData.map(d => d.value))) * 100, 100)}%` 
                        }}
                      />
                    </div>
                    <Badge variant="outline" className="bg-white/5 min-w-[2rem]">
                      {item.value}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Performance Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">Average Views</span>
                <Badge className="bg-green-500/20 text-green-400">
                  {stats.averageViews}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">Engagement Rate</span>
                <Badge className="bg-blue-500/20 text-blue-400">
                  {stats.total > 0 ? Math.round((stats.totalViews / stats.total) * 100) / 100 : 0}%
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">Active Announcements</span>
                <Badge className="bg-purple-500/20 text-purple-400">
                  {stats.published}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">Completion Rate</span>
                <Badge className="bg-yellow-500/20 text-yellow-400">
                  {stats.total > 0 ? Math.round((stats.published / stats.total) * 100) : 0}%
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}