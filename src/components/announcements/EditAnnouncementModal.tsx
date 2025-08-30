'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { X, Plus, Calendar } from 'lucide-react';
import {
  Announcement,
  AnnouncementType,
  AnnouncementPriority,
  UpdateAnnouncementData,
  AnnouncementFormData,
  AnnouncementValidation,
} from '@/types/announcement';

interface EditAnnouncementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  announcement: Announcement | null;
  onSubmit: (id: string, data: UpdateAnnouncementData) => Promise<void>;
  loading?: boolean;
}

const announcementTypes: { value: AnnouncementType; label: string }[] = [
  { value: 'general', label: 'General' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'event', label: 'Event' },
  { value: 'policy', label: 'Policy' },
  { value: 'celebration', label: 'Celebration' },
];

const priorityLevels: { value: AnnouncementPriority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

const audienceOptions = [
  { value: 'all', label: 'All Users' },
  { value: 'employees', label: 'Employees' },
  { value: 'managers', label: 'Managers' },
  { value: 'admins', label: 'Administrators' },
  { value: 'contractors', label: 'Contractors' },
];

export function EditAnnouncementModal({
  open,
  onOpenChange,
  announcement,
  onSubmit,
  loading = false,
}: EditAnnouncementModalProps) {
  const [formData, setFormData] = useState<AnnouncementFormData>({
    title: '',
    content: '',
    type: 'general',
    priority: 'medium',
    targetAudience: ['all'],
    tags: [],
    expiresAt: '',
    isSticky: false,
  });
  
  const [originalData, setOriginalData] = useState<AnnouncementFormData | null>(null);
  const [newTag, setNewTag] = useState('');
  const [errors, setErrors] = useState<AnnouncementValidation>({
    title: '',
    content: '',
    type: '',
    priority: '',
    targetAudience: '',
    expiresAt: '',
  });

  // Initialize form data when announcement changes
  useEffect(() => {
    if (announcement && open) {
      const initialData: AnnouncementFormData = {
        title: announcement.title,
        content: announcement.content,
        type: announcement.type,
        priority: announcement.priority,
        targetAudience: [...announcement.targetAudience],
        tags: [...announcement.tags],
        expiresAt: announcement.expiresAt 
          ? new Date(announcement.expiresAt.getTime() - announcement.expiresAt.getTimezoneOffset() * 60000)
              .toISOString().slice(0, 16)
          : '',
        isSticky: announcement.isSticky,
      };
      setFormData(initialData);
      setOriginalData(initialData);
    }
  }, [announcement, open]);

  const validateForm = (): boolean => {
    const newErrors: AnnouncementValidation = {
      title: '',
      content: '',
      type: '',
      priority: '',
      targetAudience: '',
      expiresAt: '',
    };

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Content is required';
    } else if (formData.content.length > 2000) {
      newErrors.content = 'Content must be less than 2000 characters';
    }

    if (formData.targetAudience.length === 0) {
      newErrors.targetAudience = 'At least one target audience is required';
    }

    if (formData.expiresAt) {
      const expiryDate = new Date(formData.expiresAt);
      if (expiryDate <= new Date()) {
        newErrors.expiresAt = 'Expiry date must be in the future';
      }
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const getChangedFields = (): UpdateAnnouncementData => {
    if (!originalData || !announcement) return {};

    const changes: UpdateAnnouncementData = {};

    if (formData.title !== originalData.title) {
      changes.title = formData.title.trim();
    }
    if (formData.content !== originalData.content) {
      changes.content = formData.content.trim();
    }
    if (formData.type !== originalData.type) {
      changes.type = formData.type;
    }
    if (formData.priority !== originalData.priority) {
      changes.priority = formData.priority;
    }
    if (JSON.stringify(formData.targetAudience) !== JSON.stringify(originalData.targetAudience)) {
      changes.targetAudience = formData.targetAudience;
    }
    if (JSON.stringify(formData.tags) !== JSON.stringify(originalData.tags)) {
      changes.tags = formData.tags;
    }
    if (formData.expiresAt !== originalData.expiresAt) {
      changes.expiresAt = formData.expiresAt ? new Date(formData.expiresAt) : undefined;
    }
    if (formData.isSticky !== originalData.isSticky) {
      changes.isSticky = formData.isSticky;
    }

    return changes;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!announcement || !validateForm()) {
      return;
    }

    const changes = getChangedFields();
    
    // If no changes, just close the modal
    if (Object.keys(changes).length === 0) {
      handleClose();
      return;
    }

    try {
      await onSubmit(announcement.id, changes);
      handleClose();
    } catch (error) {
      console.error('Failed to update announcement:', error);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      content: '',
      type: 'general',
      priority: 'medium',
      targetAudience: ['all'],
      tags: [],
      expiresAt: '',
      isSticky: false,
    });
    setOriginalData(null);
    setNewTag('');
    setErrors({
      title: '',
      content: '',
      type: '',
      priority: '',
      targetAudience: '',
      expiresAt: '',
    });
    onOpenChange(false);
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove),
    }));
  };

  const toggleAudience = (audience: string) => {
    setFormData(prev => {
      const newAudience = prev.targetAudience.includes(audience)
        ? prev.targetAudience.filter(a => a !== audience)
        : [...prev.targetAudience, audience];
      
      return { ...prev, targetAudience: newAudience };
    });
  };

  if (!announcement) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Announcement</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter announcement title"
              className={errors.title ? 'border-red-500' : ''}
            />
            {errors.title && (
              <p className="text-sm text-red-400">{errors.title}</p>
            )}
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Content *</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              placeholder="Enter announcement content"
              rows={6}
              className={errors.content ? 'border-red-500' : ''}
            />
            <div className="flex justify-between text-xs text-white/60">
              <span>{errors.content && <span className="text-red-400">{errors.content}</span>}</span>
              <span>{formData.content.length}/2000</span>
            </div>
          </div>

          {/* Type and Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value: AnnouncementType) => 
                  setFormData(prev => ({ ...prev, type: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {announcementTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value: AnnouncementPriority) => 
                  setFormData(prev => ({ ...prev, priority: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorityLevels.map((priority) => (
                    <SelectItem key={priority.value} value={priority.value}>
                      {priority.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Target Audience */}
          <div className="space-y-2">
            <Label>Target Audience *</Label>
            <div className="flex flex-wrap gap-2">
              {audienceOptions.map((option) => (
                <Badge
                  key={option.value}
                  variant={formData.targetAudience.includes(option.value) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleAudience(option.value)}
                >
                  {option.label}
                </Badge>
              ))}
            </div>
            {errors.targetAudience && (
              <p className="text-sm text-red-400">{errors.targetAudience}</p>
            )}
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label>Tags</Label>
            <div className="flex gap-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add a tag"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <Button type="button" onClick={addTag} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {formData.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="bg-white/5">
                    #{tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-1 hover:text-red-400"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Expiry Date */}
          <div className="space-y-2">
            <Label htmlFor="expiresAt">Expiry Date (Optional)</Label>
            <div className="relative">
              <Input
                id="expiresAt"
                type="datetime-local"
                value={formData.expiresAt}
                onChange={(e) => setFormData(prev => ({ ...prev, expiresAt: e.target.value }))}
                className={errors.expiresAt ? 'border-red-500' : ''}
              />
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60 pointer-events-none" />
            </div>
            {errors.expiresAt && (
              <p className="text-sm text-red-400">{errors.expiresAt}</p>
            )}
          </div>

          {/* Sticky */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Pin Announcement</Label>
              <p className="text-sm text-white/60">
                Pinned announcements appear at the top of the list
              </p>
            </div>
            <Switch
              checked={formData.isSticky}
              onCheckedChange={(checked) => 
                setFormData(prev => ({ ...prev, isSticky: checked }))
              }
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Updating...' : 'Update Announcement'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}