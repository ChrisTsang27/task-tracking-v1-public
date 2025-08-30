'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import {
  Search,
  Filter,
  X,
  Calendar as CalendarIcon,
  User,
  Tag,
} from 'lucide-react';
import {
  AnnouncementFilters as Filters,
  AnnouncementType,
  AnnouncementPriority,
  AnnouncementStatus,
} from '@/types/announcement';
import { format } from 'date-fns';

interface AnnouncementFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Partial<Filters>) => void;
  onClearFilters: () => void;
}

const typeOptions: { value: AnnouncementType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'general', label: 'General' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'event', label: 'Event' },
  { value: 'policy', label: 'Policy' },
  { value: 'celebration', label: 'Celebration' },
];

const priorityOptions: { value: AnnouncementPriority | 'all'; label: string }[] = [
  { value: 'all', label: 'All Priorities' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

const statusOptions: { value: AnnouncementStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Status' },
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
  { value: 'expired', label: 'Expired' },
];

const commonTags = [
  'product', 'launch', 'features', 'maintenance', 'downtime', 'event',
  'team-building', 'networking', 'security', 'policy', 'compliance',
  'update', 'announcement', 'important', 'urgent', 'celebration'
];

export function AnnouncementFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: AnnouncementFiltersProps) {
  const [showDatePicker, setShowDatePicker] = useState<'start' | 'end' | null>(null);
  const [newTag, setNewTag] = useState('');

  const hasActiveFilters = 
    filters.search ||
    filters.type !== 'all' ||
    filters.priority !== 'all' ||
    filters.status !== 'all' ||
    filters.author ||
    filters.tags.length > 0 ||
    filters.dateRange.start ||
    filters.dateRange.end;

  const addTag = (tag: string) => {
    if (tag && !filters.tags.includes(tag)) {
      onFiltersChange({
        tags: [...filters.tags, tag],
      });
    }
    setNewTag('');
  };

  const removeTag = (tagToRemove: string) => {
    onFiltersChange({
      tags: filters.tags.filter(tag => tag !== tagToRemove),
    });
  };

  const handleDateSelect = (date: Date | undefined, type: 'start' | 'end') => {
    onFiltersChange({
      dateRange: {
        ...filters.dateRange,
        [type]: date,
      },
    });
    setShowDatePicker(null);
  };

  const clearDateRange = () => {
    onFiltersChange({
      dateRange: {},
    });
  };

  return (
    <Card variant="elevated">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
            <Input
              placeholder="Search announcements..."
              value={filters.search}
              onChange={(e) => onFiltersChange({ search: e.target.value })}
              className="pl-10"
            />
          </div>

          {/* Filter Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Type Filter */}
            <Select
              value={filters.type}
              onValueChange={(value: AnnouncementType | 'all') => 
                onFiltersChange({ type: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                {typeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Priority Filter */}
            <Select
              value={filters.priority}
              onValueChange={(value: AnnouncementPriority | 'all') => 
                onFiltersChange({ priority: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                {priorityOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select
              value={filters.status}
              onValueChange={(value: AnnouncementStatus | 'all') => 
                onFiltersChange({ status: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Author Filter */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
              <Input
                placeholder="Author..."
                value={filters.author}
                onChange={(e) => onFiltersChange({ author: e.target.value })}
                className="pl-10"
              />
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="space-y-4">
            {/* Tags */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-white/60" />
                <span className="text-sm font-medium text-white/80">Tags</span>
              </div>
              
              <div className="flex gap-2">
                <Input
                  placeholder="Add tag filter..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(newTag))}
                  className="flex-1"
                />
                <Button 
                  type="button" 
                  onClick={() => addTag(newTag)}
                  size="sm"
                  disabled={!newTag.trim()}
                >
                  Add
                </Button>
              </div>
              
              {/* Common Tags */}
              <div className="flex flex-wrap gap-1">
                {commonTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="cursor-pointer text-xs bg-white/5 hover:bg-white/10"
                    onClick={() => addTag(tag)}
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
              
              {/* Active Tags */}
              {filters.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {filters.tags.map((tag) => (
                    <Badge key={tag} className="bg-blue-500/20 text-blue-400">
                      #{tag}
                      <button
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

            {/* Date Range */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-white/60" />
                <span className="text-sm font-medium text-white/80">Date Range</span>
              </div>
              
              <div className="flex gap-2">
                <Popover 
                  open={showDatePicker === 'start'} 
                  onOpenChange={(open) => setShowDatePicker(open ? 'start' : null)}
                >
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="flex-1 justify-start">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      {filters.dateRange.start 
                        ? format(filters.dateRange.start, 'MMM dd, yyyy')
                        : 'Start date'
                      }
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={filters.dateRange.start}
                      onSelect={(date) => handleDateSelect(date, 'start')}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                
                <Popover 
                  open={showDatePicker === 'end'} 
                  onOpenChange={(open) => setShowDatePicker(open ? 'end' : null)}
                >
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="flex-1 justify-start">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      {filters.dateRange.end 
                        ? format(filters.dateRange.end, 'MMM dd, yyyy')
                        : 'End date'
                      }
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={filters.dateRange.end}
                      onSelect={(date) => handleDateSelect(date, 'end')}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                
                {(filters.dateRange.start || filters.dateRange.end) && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={clearDateRange}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Active Filters Summary */}
          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-white/60" />
                <span className="text-sm text-white/60">Active filters applied</span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onClearFilters}
              >
                Clear All
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}