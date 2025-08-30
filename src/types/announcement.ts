export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: AnnouncementType;
  priority: AnnouncementPriority;
  status: AnnouncementStatus;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  targetAudience: string[];
  tags: string[];
  publishedAt?: Date;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  viewCount: number;
  isSticky: boolean;
  attachments?: AnnouncementAttachment[];
}

export type AnnouncementType = 'general' | 'urgent' | 'maintenance' | 'event' | 'policy' | 'celebration';

export type AnnouncementPriority = 'low' | 'medium' | 'high' | 'critical';

export type AnnouncementStatus = 'draft' | 'published' | 'archived' | 'expired';

export interface AnnouncementAttachment {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
}

export interface CreateAnnouncementData {
  title: string;
  content: string;
  type: AnnouncementType;
  priority: AnnouncementPriority;
  targetAudience: string[];
  tags: string[];
  expiresAt?: Date;
  isSticky: boolean;
  attachments?: File[];
}

export interface UpdateAnnouncementData {
  title?: string;
  content?: string;
  type?: AnnouncementType;
  priority?: AnnouncementPriority;
  targetAudience?: string[];
  tags?: string[];
  expiresAt?: Date;
  isSticky?: boolean;
  status?: AnnouncementStatus;
}

export interface AnnouncementFilters {
  search: string;
  type: AnnouncementType | 'all';
  priority: AnnouncementPriority | 'all';
  status: AnnouncementStatus | 'all';
  author: string;
  tags: string[];
  dateRange: {
    start?: Date;
    end?: Date;
  };
}

export interface AnnouncementStats {
  total: number;
  published: number;
  draft: number;
  archived: number;
  expired: number;
  totalViews: number;
  averageViews: number;
  byType: Record<AnnouncementType, number>;
  byPriority: Record<AnnouncementPriority, number>;
  recentActivity: {
    created: number;
    updated: number;
    published: number;
  };
}

export interface AnnouncementFormData {
  title: string;
  content: string;
  type: AnnouncementType;
  priority: AnnouncementPriority;
  targetAudience: string[];
  tags: string[];
  expiresAt: string;
  isSticky: boolean;
}

export interface AnnouncementValidation {
  title: string;
  content: string;
  type: string;
  priority: string;
  targetAudience: string;
  expiresAt: string;
}