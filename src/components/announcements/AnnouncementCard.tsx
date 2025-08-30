'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  MoreHorizontal,
  Edit,
  Trash2,
  Archive,
  Copy,
  Eye,
  Pin,
  PinOff,
  Send,
  Clock,
  AlertTriangle,
  Calendar,
  Settings,
  Megaphone,
  PartyPopper,
} from 'lucide-react';
import { Announcement, AnnouncementType, AnnouncementPriority } from '@/types/announcement';
import { formatDistanceToNow } from 'date-fns';

interface AnnouncementCardProps {
  announcement: Announcement;
  onEdit: (announcement: Announcement) => void;
  onDelete: (id: string) => void;
  onPublish: (id: string) => void;
  onArchive: (id: string) => void;
  onDuplicate: (id: string) => void;
  onToggleSticky: (id: string, isSticky: boolean) => void;
}

const typeIcons: Record<AnnouncementType, React.ReactNode> = {
  general: <Megaphone className="h-4 w-4" />,
  urgent: <AlertTriangle className="h-4 w-4" />,
  maintenance: <Settings className="h-4 w-4" />,
  event: <Calendar className="h-4 w-4" />,
  policy: <Settings className="h-4 w-4" />,
  celebration: <PartyPopper className="h-4 w-4" />,
};

const typeColors: Record<AnnouncementType, string> = {
  general: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  urgent: 'bg-red-500/20 text-red-400 border-red-500/30',
  maintenance: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  event: 'bg-green-500/20 text-green-400 border-green-500/30',
  policy: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  celebration: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
};

const priorityColors: Record<AnnouncementPriority, string> = {
  low: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const statusColors = {
  draft: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  published: 'bg-green-500/20 text-green-400 border-green-500/30',
  archived: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  expired: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export function AnnouncementCard({
  announcement,
  onEdit,
  onDelete,
  onPublish,
  onArchive,
  onDuplicate,
  onToggleSticky,
}: AnnouncementCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const isExpired = announcement.expiresAt && announcement.expiresAt < new Date();
  const actualStatus = isExpired ? 'expired' : announcement.status;

  const handleDelete = () => {
    onDelete(announcement.id);
    setShowDeleteDialog(false);
  };

  const truncateContent = (content: string, maxLength: number = 200) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <>
      <Card 
        variant="elevated" 
        hover 
        className={`group transition-all duration-200 ${
          announcement.isSticky ? 'ring-2 ring-yellow-500/30' : ''
        }`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                {announcement.isSticky && (
                  <Pin className="h-4 w-4 text-yellow-400 flex-shrink-0" />
                )}
                <h3 className="text-lg font-semibold text-white truncate">
                  {announcement.title}
                </h3>
              </div>
              
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className={typeColors[announcement.type]}>
                  {typeIcons[announcement.type]}
                  <span className="ml-1 capitalize">{announcement.type}</span>
                </Badge>
                
                <Badge className={priorityColors[announcement.priority]}>
                  <span className="capitalize">{announcement.priority}</span>
                </Badge>
                
                <Badge className={statusColors[actualStatus]}>
                  <span className="capitalize">{actualStatus}</span>
                </Badge>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => onEdit(announcement)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                
                <DropdownMenuItem onClick={() => onDuplicate(announcement.id)}>
                  <Copy className="h-4 w-4 mr-2" />
                  Duplicate
                </DropdownMenuItem>
                
                <DropdownMenuItem 
                  onClick={() => onToggleSticky(announcement.id, !announcement.isSticky)}
                >
                  {announcement.isSticky ? (
                    <PinOff className="h-4 w-4 mr-2" />
                  ) : (
                    <Pin className="h-4 w-4 mr-2" />
                  )}
                  {announcement.isSticky ? 'Unpin' : 'Pin'}
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                
                {announcement.status === 'draft' && (
                  <DropdownMenuItem onClick={() => onPublish(announcement.id)}>
                    <Send className="h-4 w-4 mr-2" />
                    Publish
                  </DropdownMenuItem>
                )}
                
                {announcement.status === 'published' && (
                  <DropdownMenuItem onClick={() => onArchive(announcement.id)}>
                    <Archive className="h-4 w-4 mr-2" />
                    Archive
                  </DropdownMenuItem>
                )}
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem 
                  onClick={() => setShowDeleteDialog(true)}
                  className="text-red-400 focus:text-red-300"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="space-y-4">
            <div className="text-white/80 text-sm leading-relaxed">
              {expanded ? announcement.content : truncateContent(announcement.content)}
              {announcement.content.length > 200 && (
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="ml-2 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  {expanded ? 'Show less' : 'Show more'}
                </button>
              )}
            </div>
            
            {announcement.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {announcement.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-xs bg-white/5 text-white/70 border-white/20"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}
            
            <div className="flex items-center justify-between text-xs text-white/60">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <img
                    src={announcement.author.avatar || '/avatars/default.jpg'}
                    alt={announcement.author.name}
                    className="w-5 h-5 rounded-full"
                  />
                  <span>{announcement.author.name}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  <span>{announcement.viewCount} views</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                {announcement.expiresAt && (
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>
                      Expires {formatDistanceToNow(announcement.expiresAt, { addSuffix: true })}
                    </span>
                  </div>
                )}
                
                <div>
                  {announcement.publishedAt
                    ? `Published ${formatDistanceToNow(announcement.publishedAt, { addSuffix: true })}`
                    : `Created ${formatDistanceToNow(announcement.createdAt, { addSuffix: true })}`
                  }
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Announcement</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{announcement.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}