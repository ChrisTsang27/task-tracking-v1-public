'use client';

import React, { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Send,
  Save,
  Paperclip,
  X,
  Upload,
  FileText,
  Image,
  File,
  Users,
  Calendar,
  Eye,
  Code,
  Type
} from 'lucide-react';
import { useEmailComposer } from '@/hooks/useEmailComposer';
import { EmailRecipient, EmailEditorMode } from '@/types/email';
import { cn } from '@/lib/utils';

interface EmailComposerProps {
  className?: string;
}

export function EmailComposer({ className }: EmailComposerProps) {
  const {
    composerState,
    templates,
    editorMode,
    isLoading,
    error,
    updateComposer,
    addRecipient,
    removeRecipient,
    addAttachment,
    removeAttachment,
    applyTemplate,
    saveDraft,
    sendEmail,
    clearComposer,
    setEditorMode,
    validateEmail
  } = useEmailComposer();

  const [recipientInput, setRecipientInput] = useState('');
  const [recipientType, setRecipientType] = useState<'to' | 'cc' | 'bcc'>('to');
  const [isDragOver, setIsDragOver] = useState(false);
  const [showScheduler, setShowScheduler] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validation = validateEmail();

  // Handle drag and drop for attachments
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      if (file.size <= 25 * 1024 * 1024) { // 25MB limit
        addAttachment(file);
      }
    });
  }, [addAttachment]);

  // Handle file input
  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      if (file.size <= 25 * 1024 * 1024) {
        addAttachment(file);
      }
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [addAttachment]);

  // Add recipient
  const handleAddRecipient = useCallback(() => {
    if (recipientInput.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailRegex.test(recipientInput.trim())) {
        addRecipient({
          email: recipientInput.trim(),
          type: recipientType
        });
        setRecipientInput('');
      }
    }
  }, [recipientInput, recipientType, addRecipient]);

  // Handle send
  const handleSend = useCallback(async () => {
    try {
      await sendEmail();
    } catch (err) {
      console.error('Failed to send email:', err);
    }
  }, [sendEmail]);

  // Handle save draft
  const handleSaveDraft = useCallback(async () => {
    try {
      await saveDraft();
    } catch (err) {
      console.error('Failed to save draft:', err);
    }
  }, [saveDraft]);

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get file icon
  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="h-4 w-4" />;
    if (type.includes('text') || type.includes('document')) return <FileText className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Compose Email</h2>
          <p className="text-muted-foreground">Create and send emails with attachments</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Editor Mode Toggle */}
          <Select value={editorMode} onValueChange={(value: EmailEditorMode) => setEditorMode(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rich">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Rich
                </div>
              </SelectItem>
              <SelectItem value="html">
                <div className="flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  HTML
                </div>
              </SelectItem>
              <SelectItem value="plain">
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4" />
                  Plain
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-4">
            <p className="text-red-600">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Template Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Email Templates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map(template => (
              <div
                key={template.id}
                className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => applyTemplate(template)}
              >
                <h4 className="font-medium">{template.name}</h4>
                <p className="text-sm text-muted-foreground mt-1">{template.subject}</p>
                {template.category && (
                  <Badge variant="secondary" className="mt-2">
                    {template.category}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recipients */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Users className="h-5 w-5" />
            Recipients
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Recipient */}
          <div className="flex gap-2">
            <Select value={recipientType} onValueChange={(value: 'to' | 'cc' | 'bcc') => setRecipientType(value)}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="to">To</SelectItem>
                <SelectItem value="cc">CC</SelectItem>
                <SelectItem value="bcc">BCC</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="Enter email address"
              value={recipientInput}
              onChange={(e) => setRecipientInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddRecipient()}
              className="flex-1"
            />
            <Button onClick={handleAddRecipient} variant="outline">
              Add
            </Button>
          </div>

          {/* Recipients List */}
          {composerState.recipients.length > 0 && (
            <div className="space-y-2">
              {['to', 'cc', 'bcc'].map(type => {
                const recipients = composerState.recipients.filter(r => r.type === type);
                if (recipients.length === 0) return null;

                return (
                  <div key={type} className="space-y-2">
                    <h5 className="font-medium text-sm uppercase text-muted-foreground">
                      {type.toUpperCase()}
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {recipients.map(recipient => (
                        <Badge key={recipient.id} variant="secondary" className="flex items-center gap-1">
                          {recipient.name || recipient.email}
                          <button
                            onClick={() => removeRecipient(recipient.id)}
                            className="ml-1 hover:text-red-500"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Subject */}
      <Card>
        <CardContent className="pt-6">
          <Input
            placeholder="Email subject"
            value={composerState.subject}
            onChange={(e) => updateComposer({ subject: e.target.value })}
            className={cn(!validation.subject && 'border-red-300')}
          />
        </CardContent>
      </Card>

      {/* Content */}
      <Card>
        <CardContent className="pt-6">
          <Textarea
            placeholder="Write your email content here..."
            value={composerState.content}
            onChange={(e) => updateComposer({ content: e.target.value })}
            className={cn('min-h-[300px]', !validation.content && 'border-red-300')}
          />
        </CardContent>
      </Card>

      {/* Attachments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Paperclip className="h-5 w-5" />
            Attachments
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Drop Zone */}
          <div
            className={cn(
              'border-2 border-dashed rounded-lg p-8 text-center transition-colors',
              isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300',
              'hover:border-gray-400'
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <Upload className="h-8 w-8 mx-auto mb-4 text-gray-400" />
            <p className="text-lg font-medium mb-2">Drop files here or click to upload</p>
            <p className="text-sm text-muted-foreground mb-4">Maximum file size: 25MB</p>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
            >
              Choose Files
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>

          {/* Attachments List */}
          {composerState.attachments.length > 0 && (
            <div className="mt-4 space-y-2">
              <h5 className="font-medium">Attached Files</h5>
              {composerState.attachments.map(attachment => (
                <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    {getFileIcon(attachment.type)}
                    <div>
                      <p className="font-medium">{attachment.name}</p>
                      <p className="text-sm text-muted-foreground">{formatFileSize(attachment.size)}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeAttachment(attachment.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setShowScheduler(!showScheduler)}
          >
            <Calendar className="h-4 w-4 mr-2" />
            Schedule
          </Button>
          <Button variant="outline" onClick={clearComposer}>
            Clear
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleSaveDraft}
            disabled={isLoading}
          >
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button
            onClick={handleSend}
            disabled={!validation.overall || isLoading}
          >
            <Send className="h-4 w-4 mr-2" />
            {isLoading ? 'Sending...' : 'Send Email'}
          </Button>
        </div>
      </div>

      {/* Validation Errors */}
      {!validation.overall && validation.errors.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-4">
            <h5 className="font-medium text-red-800 mb-2">Please fix the following issues:</h5>
            <ul className="list-disc list-inside space-y-1 text-red-600">
              {validation.errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}