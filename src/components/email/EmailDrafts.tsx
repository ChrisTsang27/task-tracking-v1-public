'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  FileText,
  MoreVertical,
  Edit,
  Trash2,
  Send,
  Clock,
  Users,
  Paperclip
} from 'lucide-react';
import { useEmailComposer } from '@/hooks/useEmailComposer';
import { EmailDraft } from '@/types/email';
import { cn } from '@/lib/utils';

interface EmailDraftsProps {
  className?: string;
  onEditDraft?: (draft: EmailDraft) => void;
}

export function EmailDrafts({ className, onEditDraft }: EmailDraftsProps) {
  const { drafts, loadDraft } = useEmailComposer();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const handleEditDraft = (draft: EmailDraft) => {
    loadDraft(draft);
    onEditDraft?.(draft);
  };

  const handleDeleteDraft = (draftId: string) => {
    // In a real app, this would call an API to delete the draft
    console.log('Delete draft:', draftId);
  };

  const handleSendDraft = (draft: EmailDraft) => {
    loadDraft(draft);
    // In a real app, this would trigger the send flow
    console.log('Send draft:', draft.id);
  };

  if (drafts.length === 0) {
    return (
      <Card className={cn('', className)}>
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No drafts yet</h3>
            <p className="text-gray-500">Your email drafts will appear here</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Email Drafts</h2>
          <p className="text-muted-foreground">Manage your saved email drafts</p>
        </div>
        <Badge variant="secondary">
          {drafts.length} {drafts.length === 1 ? 'draft' : 'drafts'}
        </Badge>
      </div>

      <div className="grid gap-4">
        {drafts.map((draft) => (
          <Card key={draft.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg truncate">
                    {draft.subject || 'No Subject'}
                  </CardTitle>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {formatDate(draft.updated_at)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {draft.recipients.length} recipient{draft.recipients.length !== 1 ? 's' : ''}
                    </div>
                    {draft.attachments.length > 0 && (
                      <div className="flex items-center gap-1">
                        <Paperclip className="h-4 w-4" />
                        {draft.attachments.length} attachment{draft.attachments.length !== 1 ? 's' : ''}
                      </div>
                    )}
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEditDraft(draft)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Draft
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleSendDraft(draft)}>
                      <Send className="h-4 w-4 mr-2" />
                      Send Now
                    </DropdownMenuItem>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <DropdownMenuItem
                          onSelect={(e) => e.preventDefault()}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Draft
                        </DropdownMenuItem>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Draft</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this draft? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeleteDraft(draft.id)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent>
              {/* Recipients Preview */}
              <div className="mb-3">
                <div className="flex flex-wrap gap-2">
                  {draft.recipients.slice(0, 3).map((recipient) => (
                    <Badge key={recipient.id} variant="outline" className="text-xs">
                      {recipient.type.toUpperCase()}: {recipient.name || recipient.email}
                    </Badge>
                  ))}
                  {draft.recipients.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{draft.recipients.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Content Preview */}
              <div className="text-sm text-muted-foreground">
                <p className="line-clamp-2">
                  {draft.content || 'No content'}
                </p>
              </div>

              {/* Attachments Preview */}
              {draft.attachments.length > 0 && (
                <div className="mt-3 pt-3 border-t">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Paperclip className="h-3 w-3" />
                    {draft.attachments.map((attachment, index) => (
                      <span key={attachment.id}>
                        {attachment.name}
                        {index < draft.attachments.length - 1 && ', '}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="flex items-center gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEditDraft(draft)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => handleSendDraft(draft)}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}