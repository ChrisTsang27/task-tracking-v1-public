'use client';

import React, { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { EmailComposer } from '@/components/email/EmailComposer';
import { EmailDrafts } from '@/components/email/EmailDrafts';
import { EmailTemplates } from '@/components/email/EmailTemplates';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Mail,
  Send,
  FileText,
  Template,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { EmailDraft, EmailTemplate } from '@/types/email';

type EmailView = 'compose' | 'drafts' | 'templates' | 'stats';

export default function EmailPage() {
  const [activeView, setActiveView] = useState<EmailView>('compose');
  const [activeTab, setActiveTab] = useState('compose');

  // Mock stats data
  const emailStats = {
    total_sent: 1247,
    total_drafts: 8,
    total_templates: 12,
    sent_today: 23,
    failed_today: 2,
    pending: 5
  };

  const handleEditDraft = (draft: EmailDraft) => {
    setActiveTab('compose');
    setActiveView('compose');
  };

  const handleUseTemplate = (template: EmailTemplate) => {
    setActiveTab('compose');
    setActiveView('compose');
  };

  const renderStats = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Email Statistics</h2>
        <p className="text-muted-foreground">Overview of your email activity</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emailStats.total_sent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All time emails sent</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sent Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emailStats.sent_today}</div>
            <p className="text-xs text-muted-foreground">Successfully delivered</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Failed Today</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emailStats.failed_today}</div>
            <p className="text-xs text-muted-foreground">Delivery failures</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emailStats.pending}</div>
            <p className="text-xs text-muted-foreground">Scheduled emails</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Drafts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emailStats.total_drafts}</div>
            <p className="text-xs text-muted-foreground">Saved drafts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Templates</CardTitle>
            <Template className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emailStats.total_templates}</div>
            <p className="text-xs text-muted-foreground">Available templates</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                id: 1,
                action: 'Email sent',
                subject: 'Weekly Project Update',
                recipient: 'team@company.com',
                time: '2 minutes ago',
                status: 'success'
              },
              {
                id: 2,
                action: 'Draft saved',
                subject: 'Client Meeting Follow-up',
                recipient: 'client@example.com',
                time: '15 minutes ago',
                status: 'draft'
              },
              {
                id: 3,
                action: 'Email failed',
                subject: 'System Notification',
                recipient: 'invalid@email.com',
                time: '1 hour ago',
                status: 'failed'
              },
              {
                id: 4,
                action: 'Template used',
                subject: 'Welcome Email',
                recipient: 'newuser@company.com',
                time: '2 hours ago',
                status: 'success'
              }
            ].map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' :
                    activity.status === 'failed' ? 'bg-red-500' :
                    'bg-yellow-500'
                  }`} />
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">
                      {activity.subject} → {activity.recipient}
                    </p>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {activity.time}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Email Composer</h1>
            <p className="text-muted-foreground">Create, manage, and send emails with drag-and-drop functionality</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {emailStats.total_drafts} drafts
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Template className="h-3 w-3" />
              {emailStats.total_templates} templates
            </Badge>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="compose" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Compose
            </TabsTrigger>
            <TabsTrigger value="drafts" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Drafts
              {emailStats.total_drafts > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {emailStats.total_drafts}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="templates" className="flex items-center gap-2">
              <Template className="h-4 w-4" />
              Templates
              <Badge variant="secondary" className="ml-1">
                {emailStats.total_templates}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Statistics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="compose" className="mt-6">
            <EmailComposer />
          </TabsContent>

          <TabsContent value="drafts" className="mt-6">
            <EmailDrafts onEditDraft={handleEditDraft} />
          </TabsContent>

          <TabsContent value="templates" className="mt-6">
            <EmailTemplates onUseTemplate={handleUseTemplate} />
          </TabsContent>

          <TabsContent value="stats" className="mt-6">
            {renderStats()}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}