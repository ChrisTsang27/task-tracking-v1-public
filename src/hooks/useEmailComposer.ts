'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  EmailRecipient,
  EmailAttachment,
  EmailTemplate,
  EmailDraft,
  EmailComposerState,
  EmailValidation,
  EmailEditorMode
} from '@/types/email';

// Mock data for development
const mockTemplates: EmailTemplate[] = [
  {
    id: '1',
    name: 'Welcome Email',
    subject: 'Welcome to {{company_name}}!',
    content: '<h1>Welcome {{user_name}}!</h1><p>We\'re excited to have you on board.</p>',
    variables: ['company_name', 'user_name'],
    category: 'onboarding',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Meeting Reminder',
    subject: 'Reminder: {{meeting_title}} - {{meeting_date}}',
    content: '<p>This is a reminder about your upcoming meeting:</p><p><strong>{{meeting_title}}</strong></p><p>Date: {{meeting_date}}</p><p>Time: {{meeting_time}}</p>',
    variables: ['meeting_title', 'meeting_date', 'meeting_time'],
    category: 'meetings',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

const mockDrafts: EmailDraft[] = [
  {
    id: '1',
    subject: 'Project Update',
    content: 'Here\'s the latest update on our project...',
    recipients: [
      { id: '1', email: 'john@example.com', name: 'John Doe', type: 'to' }
    ],
    attachments: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export function useEmailComposer() {
  const [composerState, setComposerState] = useState<EmailComposerState>({
    subject: '',
    content: '',
    recipients: [],
    attachments: [],
    is_draft: false
  });

  const [templates, setTemplates] = useState<EmailTemplate[]>(mockTemplates);
  const [drafts, setDrafts] = useState<EmailDraft[]>(mockDrafts);
  const [editorMode, setEditorMode] = useState<EmailEditorMode>('rich');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Validation
  const validateEmail = useCallback((state: EmailComposerState): EmailValidation => {
    const errors: string[] = [];
    const validation: EmailValidation = {
      subject: true,
      content: true,
      recipients: true,
      attachments: true,
      overall: true,
      errors
    };

    if (!state.subject.trim()) {
      validation.subject = false;
      errors.push('Subject is required');
    }

    if (!state.content.trim()) {
      validation.content = false;
      errors.push('Email content is required');
    }

    if (state.recipients.length === 0) {
      validation.recipients = false;
      errors.push('At least one recipient is required');
    }

    // Validate email addresses
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const invalidEmails = state.recipients.filter(r => !emailRegex.test(r.email));
    if (invalidEmails.length > 0) {
      validation.recipients = false;
      errors.push(`Invalid email addresses: ${invalidEmails.map(e => e.email).join(', ')}`);
    }

    // Check attachment size (max 25MB total)
    const totalSize = state.attachments.reduce((sum, att) => sum + att.size, 0);
    if (totalSize > 25 * 1024 * 1024) {
      validation.attachments = false;
      errors.push('Total attachment size cannot exceed 25MB');
    }

    validation.overall = validation.subject && validation.content && validation.recipients && validation.attachments;
    return validation;
  }, []);

  // Update composer state
  const updateComposer = useCallback((updates: Partial<EmailComposerState>) => {
    setComposerState(prev => ({ ...prev, ...updates }));
  }, []);

  // Add recipient
  const addRecipient = useCallback((recipient: Omit<EmailRecipient, 'id'>) => {
    const newRecipient: EmailRecipient = {
      ...recipient,
      id: Date.now().toString()
    };
    setComposerState(prev => ({
      ...prev,
      recipients: [...prev.recipients, newRecipient]
    }));
  }, []);

  // Remove recipient
  const removeRecipient = useCallback((id: string) => {
    setComposerState(prev => ({
      ...prev,
      recipients: prev.recipients.filter(r => r.id !== id)
    }));
  }, []);

  // Add attachment
  const addAttachment = useCallback((file: File) => {
    const attachment: EmailAttachment = {
      id: Date.now().toString(),
      name: file.name,
      size: file.size,
      type: file.type,
      file
    };
    setComposerState(prev => ({
      ...prev,
      attachments: [...prev.attachments, attachment]
    }));
  }, []);

  // Remove attachment
  const removeAttachment = useCallback((id: string) => {
    setComposerState(prev => ({
      ...prev,
      attachments: prev.attachments.filter(a => a.id !== id)
    }));
  }, []);

  // Apply template
  const applyTemplate = useCallback((template: EmailTemplate, variables?: Record<string, string>) => {
    let subject = template.subject;
    let content = template.content;

    if (variables) {
      Object.entries(variables).forEach(([key, value]) => {
        const placeholder = `{{${key}}}`;
        subject = subject.replace(new RegExp(placeholder, 'g'), value);
        content = content.replace(new RegExp(placeholder, 'g'), value);
      });
    }

    setComposerState(prev => ({
      ...prev,
      subject,
      content,
      template_id: template.id
    }));
  }, []);

  // Save as draft
  const saveDraft = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const draft: EmailDraft = {
        id: Date.now().toString(),
        ...composerState,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      setDrafts(prev => [...prev, draft]);
      setComposerState(prev => ({ ...prev, is_draft: true }));
      return draft;
    } catch (err) {
      setError('Failed to save draft');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [composerState]);

  // Load draft
  const loadDraft = useCallback((draft: EmailDraft) => {
    setComposerState({
      subject: draft.subject,
      content: draft.content,
      recipients: draft.recipients,
      attachments: draft.attachments,
      template_id: draft.template_id,
      scheduled_at: draft.scheduled_at,
      is_draft: true
    });
  }, []);

  // Send email
  const sendEmail = useCallback(async (scheduleAt?: Date) => {
    const validation = validateEmail(composerState);
    if (!validation.overall) {
      throw new Error(validation.errors.join(', '));
    }

    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear composer after sending
      setComposerState({
        subject: '',
        content: '',
        recipients: [],
        attachments: [],
        is_draft: false
      });

      return { success: true, message: 'Email sent successfully!' };
    } catch (err) {
      setError('Failed to send email');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [composerState, validateEmail]);

  // Clear composer
  const clearComposer = useCallback(() => {
    setComposerState({
      subject: '',
      content: '',
      recipients: [],
      attachments: [],
      is_draft: false
    });
  }, []);

  return {
    // State
    composerState,
    templates,
    drafts,
    editorMode,
    isLoading,
    error,

    // Actions
    updateComposer,
    addRecipient,
    removeRecipient,
    addAttachment,
    removeAttachment,
    applyTemplate,
    saveDraft,
    loadDraft,
    sendEmail,
    clearComposer,
    setEditorMode,
    validateEmail: () => validateEmail(composerState)
  };
}