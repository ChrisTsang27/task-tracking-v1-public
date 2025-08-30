'use client';

import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Plus,
  Megaphone,
  BarChart3,
  Filter,
  Grid,
  List,
} from 'lucide-react';
import { useAnnouncements } from '@/hooks/useAnnouncements';
import { AnnouncementCard } from '@/components/announcements/AnnouncementCard';
import { CreateAnnouncementModal } from '@/components/announcements/CreateAnnouncementModal';
import { EditAnnouncementModal } from '@/components/announcements/EditAnnouncementModal';
import { AnnouncementFilters } from '@/components/announcements/AnnouncementFilters';
import { AnnouncementStats } from '@/components/announcements/AnnouncementStats';
import { Announcement } from '@/types/announcement';

export default function AnnouncementsPage() {
  const {
    announcements,
    filters,
    loading,
    error,
    stats,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    publishAnnouncement,
    archiveAnnouncement,
    duplicateAnnouncement,
    updateFilters,
    clearFilters,
  } = useAnnouncements();

  const [activeTab, setActiveTab] = useState('announcements');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const handleEdit = (announcement: Announcement) => {
    setEditingAnnouncement(announcement);
  };

  const handleToggleSticky = async (id: string, isSticky: boolean) => {
    try {
      await updateAnnouncement(id, { isSticky });
    } catch (error) {
      console.error('Failed to toggle sticky:', error);
    }
  };

  const hasActiveFilters = 
    filters.search ||
    filters.type !== 'all' ||
    filters.priority !== 'all' ||
    filters.status !== 'all' ||
    filters.author ||
    filters.tags.length > 0 ||
    filters.dateRange.start ||
    filters.dateRange.end;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Announcements</h1>
            <p className="text-white/70">
              Manage and publish announcements to keep your team informed
            </p>
          </div>
          <Button onClick={() => setShowCreateModal(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            New Announcement
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="announcements" className="gap-2">
              <Megaphone className="h-4 w-4" />
              Announcements
            </TabsTrigger>
            <TabsTrigger value="filters" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <span className="ml-1 w-2 h-2 bg-blue-500 rounded-full" />
              )}
            </TabsTrigger>
            <TabsTrigger value="stats" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Statistics
            </TabsTrigger>
          </TabsList>

          {/* Announcements Tab */}
          <TabsContent value="announcements" className="space-y-6">
            {/* View Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-white/70">
                  {announcements.length} announcement{announcements.length !== 1 ? 's' : ''}
                  {hasActiveFilters && ' (filtered)'}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Error State */}
            {error && (
              <Card variant="elevated" className="border-red-500/30">
                <CardContent className="p-6">
                  <p className="text-red-400">{error}</p>
                </CardContent>
              </Card>
            )}

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              </div>
            )}

            {/* Empty State */}
            {!loading && announcements.length === 0 && (
              <Card variant="elevated">
                <CardContent className="p-12 text-center">
                  <Megaphone className="h-12 w-12 text-white/40 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {hasActiveFilters ? 'No announcements match your filters' : 'No announcements yet'}
                  </h3>
                  <p className="text-white/60 mb-6">
                    {hasActiveFilters 
                      ? 'Try adjusting your filters to see more results.'
                      : 'Create your first announcement to get started.'
                    }
                  </p>
                  {hasActiveFilters ? (
                    <Button variant="outline" onClick={clearFilters}>
                      Clear Filters
                    </Button>
                  ) : (
                    <Button onClick={() => setShowCreateModal(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Announcement
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Announcements Grid/List */}
            {!loading && announcements.length > 0 && (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 lg:grid-cols-2 gap-6'
                : 'space-y-4'
              }>
                {announcements.map((announcement) => (
                  <AnnouncementCard
                    key={announcement.id}
                    announcement={announcement}
                    onEdit={handleEdit}
                    onDelete={deleteAnnouncement}
                    onPublish={publishAnnouncement}
                    onArchive={archiveAnnouncement}
                    onDuplicate={duplicateAnnouncement}
                    onToggleSticky={handleToggleSticky}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Filters Tab */}
          <TabsContent value="filters">
            <AnnouncementFilters
              filters={filters}
              onFiltersChange={updateFilters}
              onClearFilters={clearFilters}
            />
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="stats">
            <AnnouncementStats stats={stats} />
          </TabsContent>
        </Tabs>

        {/* Modals */}
        <CreateAnnouncementModal
          open={showCreateModal}
          onOpenChange={setShowCreateModal}
          onSubmit={createAnnouncement}
          loading={loading}
        />

        <EditAnnouncementModal
          open={!!editingAnnouncement}
          onOpenChange={(open) => !open && setEditingAnnouncement(null)}
          announcement={editingAnnouncement}
          onSubmit={updateAnnouncement}
          loading={loading}
        />
      </div>
    </Layout>
  );
}