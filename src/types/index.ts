// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Task types
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assigneeId?: string;
  assignee?: User;
  creatorId: string;
  creator?: User;
  dueDate?: Date;
  tags: string[];
  attachments: Attachment[];
  comments: Comment[];
  createdAt: Date;
  updatedAt: Date;
}

// Announcement types
export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  author?: User;
  isPublished: boolean;
  isPinned: boolean;
  reactions: Reaction[];
  comments: Comment[];
  createdAt: Date;
  updatedAt: Date;
}

// Comment types
export interface Comment {
  id: string;
  content: string;
  authorId: string;
  author?: User;
  taskId?: string;
  announcementId?: string;
  parentId?: string;
  replies?: Comment[];
  createdAt: Date;
  updatedAt: Date;
}

// Reaction types
export interface Reaction {
  id: string;
  type: 'like' | 'love' | 'laugh' | 'wow' | 'sad' | 'angry';
  userId: string;
  user?: User;
  announcementId?: string;
  commentId?: string;
  createdAt: Date;
}

// Attachment types
export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  taskId?: string;
  uploadedBy: string;
  createdAt: Date;
}

// Email types
export interface EmailRecipient {
  id: string;
  email: string;
  name: string;
  type: 'to' | 'cc' | 'bcc';
}

export interface EmailDraft {
  id?: string;
  subject: string;
  content: string;
  recipients: EmailRecipient[];
  attachments: Attachment[];
  scheduledAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface TaskForm {
  title: string;
  description?: string;
  status: Task['status'];
  priority: Task['priority'];
  assigneeId?: string;
  dueDate?: string;
  tags: string[];
}

export interface AnnouncementForm {
  title: string;
  content: string;
  isPublished: boolean;
  isPinned: boolean;
}

// UI Component types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'password' | 'textarea';
  error?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

// Navigation types
export interface NavItem {
  label: string;
  href: string;
  icon?: React.ComponentType;
  badge?: number;
  children?: NavItem[];
}

// Theme types
export type Theme = 'light' | 'dark' | 'system';

// Notification types
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  createdAt: Date;
}

// Filter and Sort types
export interface TaskFilters {
  status?: Task['status'][];
  priority?: Task['priority'][];
  assigneeId?: string[];
  tags?: string[];
  dueDateFrom?: Date;
  dueDateTo?: Date;
}

export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
}

// Dashboard types
export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  totalUsers: number;
  totalAnnouncements: number;
}

// Kanban types
export interface KanbanColumn {
  id: string;
  title: string;
  status: Task['status'];
  tasks: Task[];
  color?: string;
}

export interface DragDropResult {
  draggableId: string;
  type: string;
  source: {
    droppableId: string;
    index: number;
  };
  destination?: {
    droppableId: string;
    index: number;
  };
}