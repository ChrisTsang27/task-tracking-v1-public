import { useState, useEffect, useCallback } from 'react';
import {
  Announcement,
  AnnouncementFilters,
  AnnouncementStats,
  CreateAnnouncementData,
  UpdateAnnouncementData,
  AnnouncementType,
  AnnouncementPriority,
  AnnouncementStatus,
} from '@/types/announcement';

// Mock data for development
const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Welcome to the New Task Management System',
    content: 'We are excited to announce the launch of our new task management system with enhanced features including Kanban boards, advanced filtering, and real-time collaboration.',
    type: 'general',
    priority: 'high',
    status: 'published',
    author: {
      id: 'user1',
      name: 'John Doe',
      avatar: '/avatars/john.jpg',
    },
    targetAudience: ['all'],
    tags: ['product', 'launch', 'features'],
    publishedAt: new Date('2024-01-15T10:00:00Z'),
    createdAt: new Date('2024-01-15T09:00:00Z'),
    updatedAt: new Date('2024-01-15T10:00:00Z'),
    viewCount: 245,
    isSticky: true,
  },
  {
    id: '2',
    title: 'Scheduled Maintenance - January 20th',
    content: 'We will be performing scheduled maintenance on January 20th from 2:00 AM to 4:00 AM UTC. During this time, the system may be temporarily unavailable.',
    type: 'maintenance',
    priority: 'critical',
    status: 'published',
    author: {
      id: 'user2',
      name: 'Jane Smith',
      avatar: '/avatars/jane.jpg',
    },
    targetAudience: ['all'],
    tags: ['maintenance', 'downtime'],
    publishedAt: new Date('2024-01-18T14:00:00Z'),
    expiresAt: new Date('2024-01-21T00:00:00Z'),
    createdAt: new Date('2024-01-18T13:30:00Z'),
    updatedAt: new Date('2024-01-18T14:00:00Z'),
    viewCount: 189,
    isSticky: false,
  },
  {
    id: '3',
    title: 'Team Building Event - February 5th',
    content: 'Join us for our quarterly team building event on February 5th at the downtown conference center. Activities include workshops, networking, and team challenges.',
    type: 'event',
    priority: 'medium',
    status: 'published',
    author: {
      id: 'user3',
      name: 'Mike Johnson',
      avatar: '/avatars/mike.jpg',
    },
    targetAudience: ['employees'],
    tags: ['event', 'team-building', 'networking'],
    publishedAt: new Date('2024-01-19T11:00:00Z'),
    expiresAt: new Date('2024-02-06T00:00:00Z'),
    createdAt: new Date('2024-01-19T10:30:00Z'),
    updatedAt: new Date('2024-01-19T11:00:00Z'),
    viewCount: 156,
    isSticky: false,
  },
  {
    id: '4',
    title: 'New Security Policy Updates',
    content: 'Important updates to our security policies have been implemented. Please review the new guidelines and ensure compliance with the updated requirements.',
    type: 'policy',
    priority: 'high',
    status: 'draft',
    author: {
      id: 'user4',
      name: 'Sarah Wilson',
      avatar: '/avatars/sarah.jpg',
    },
    targetAudience: ['all'],
    tags: ['security', 'policy', 'compliance'],
    createdAt: new Date('2024-01-19T15:00:00Z'),
    updatedAt: new Date('2024-01-19T16:30:00Z'),
    viewCount: 0,
    isSticky: false,
  },
];

const defaultFilters: AnnouncementFilters = {
  search: '',
  type: 'all',
  priority: 'all',
  status: 'all',
  author: '',
  tags: [],
  dateRange: {},
};

export function useAnnouncements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);
  const [filteredAnnouncements, setFilteredAnnouncements] = useState<Announcement[]>(mockAnnouncements);
  const [filters, setFilters] = useState<AnnouncementFilters>(defaultFilters);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filter announcements based on current filters
  const applyFilters = useCallback(() => {
    let filtered = [...announcements];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (announcement) =>
          announcement.title.toLowerCase().includes(searchLower) ||
          announcement.content.toLowerCase().includes(searchLower) ||
          announcement.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Type filter
    if (filters.type !== 'all') {
      filtered = filtered.filter(announcement => announcement.type === filters.type);
    }

    // Priority filter
    if (filters.priority !== 'all') {
      filtered = filtered.filter(announcement => announcement.priority === filters.priority);
    }

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(announcement => announcement.status === filters.status);
    }

    // Author filter
    if (filters.author) {
      filtered = filtered.filter(announcement => 
        announcement.author.name.toLowerCase().includes(filters.author.toLowerCase())
      );
    }

    // Tags filter
    if (filters.tags.length > 0) {
      filtered = filtered.filter(announcement =>
        filters.tags.some(tag => announcement.tags.includes(tag))
      );
    }

    // Date range filter
    if (filters.dateRange.start || filters.dateRange.end) {
      filtered = filtered.filter(announcement => {
        const announcementDate = announcement.publishedAt || announcement.createdAt;
        if (filters.dateRange.start && announcementDate < filters.dateRange.start) {
          return false;
        }
        if (filters.dateRange.end && announcementDate > filters.dateRange.end) {
          return false;
        }
        return true;
      });
    }

    // Sort by sticky first, then by date
    filtered.sort((a, b) => {
      if (a.isSticky && !b.isSticky) return -1;
      if (!a.isSticky && b.isSticky) return 1;
      const dateA = a.publishedAt || a.createdAt;
      const dateB = b.publishedAt || b.createdAt;
      return dateB.getTime() - dateA.getTime();
    });

    setFilteredAnnouncements(filtered);
  }, [announcements, filters]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Calculate statistics
  const getStats = useCallback((): AnnouncementStats => {
    const stats: AnnouncementStats = {
      total: announcements.length,
      published: 0,
      draft: 0,
      archived: 0,
      expired: 0,
      totalViews: 0,
      averageViews: 0,
      byType: {
        general: 0,
        urgent: 0,
        maintenance: 0,
        event: 0,
        policy: 0,
        celebration: 0,
      },
      byPriority: {
        low: 0,
        medium: 0,
        high: 0,
        critical: 0,
      },
      recentActivity: {
        created: 0,
        updated: 0,
        published: 0,
      },
    };

    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    announcements.forEach((announcement) => {
      // Status counts
      if (announcement.status === 'published') {
        if (announcement.expiresAt && announcement.expiresAt < now) {
          stats.expired++;
        } else {
          stats.published++;
        }
      } else {
        stats[announcement.status]++;
      }

      // View counts
      stats.totalViews += announcement.viewCount;

      // Type counts
      stats.byType[announcement.type]++;

      // Priority counts
      stats.byPriority[announcement.priority]++;

      // Recent activity
      if (announcement.createdAt > weekAgo) {
        stats.recentActivity.created++;
      }
      if (announcement.updatedAt > weekAgo) {
        stats.recentActivity.updated++;
      }
      if (announcement.publishedAt && announcement.publishedAt > weekAgo) {
        stats.recentActivity.published++;
      }
    });

    stats.averageViews = stats.total > 0 ? Math.round(stats.totalViews / stats.total) : 0;

    return stats;
  }, [announcements]);

  // CRUD operations
  const createAnnouncement = useCallback(async (data: CreateAnnouncementData): Promise<Announcement> => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newAnnouncement: Announcement = {
        id: Date.now().toString(),
        ...data,
        status: 'draft',
        author: {
          id: 'current-user',
          name: 'Current User',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
        viewCount: 0,
        attachments: [],
      };

      setAnnouncements(prev => [newAnnouncement, ...prev]);
      return newAnnouncement;
    } catch (err) {
      setError('Failed to create announcement');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateAnnouncement = useCallback(async (id: string, data: UpdateAnnouncementData): Promise<Announcement> => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedAnnouncement = announcements.find(a => a.id === id);
      if (!updatedAnnouncement) {
        throw new Error('Announcement not found');
      }

      const updated: Announcement = {
        ...updatedAnnouncement,
        ...data,
        updatedAt: new Date(),
      };

      setAnnouncements(prev => prev.map(a => a.id === id ? updated : a));
      return updated;
    } catch (err) {
      setError('Failed to update announcement');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [announcements]);

  const deleteAnnouncement = useCallback(async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAnnouncements(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      setError('Failed to delete announcement');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const publishAnnouncement = useCallback(async (id: string): Promise<void> => {
    await updateAnnouncement(id, {
      status: 'published',
      publishedAt: new Date(),
    });
  }, [updateAnnouncement]);

  const archiveAnnouncement = useCallback(async (id: string): Promise<void> => {
    await updateAnnouncement(id, { status: 'archived' });
  }, [updateAnnouncement]);

  const duplicateAnnouncement = useCallback(async (id: string): Promise<Announcement> => {
    const original = announcements.find(a => a.id === id);
    if (!original) {
      throw new Error('Announcement not found');
    }

    return createAnnouncement({
      title: `${original.title} (Copy)`,
      content: original.content,
      type: original.type,
      priority: original.priority,
      targetAudience: [...original.targetAudience],
      tags: [...original.tags],
      expiresAt: original.expiresAt,
      isSticky: false,
    });
  }, [announcements, createAnnouncement]);

  const updateFilters = useCallback((newFilters: Partial<AnnouncementFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  return {
    announcements: filteredAnnouncements,
    allAnnouncements: announcements,
    filters,
    loading,
    error,
    stats: getStats(),
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    publishAnnouncement,
    archiveAnnouncement,
    duplicateAnnouncement,
    updateFilters,
    clearFilters,
  };
}