export interface EmailRecipient {
  id: string;
  email: string;
  name?: string;
  type: 'to' | 'cc' | 'bcc';
}

export interface EmailAttachment {
  id: string;
  name: string;
  size: number;
  type: string;
  url?: string;
  file?: File;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  variables?: string[];
  category?: string;
  created_at: string;
  updated_at: string;
}

export interface EmailDraft {
  id: string;
  subject: string;
  content: string;
  recipients: EmailRecipient[];
  attachments: EmailAttachment[];
  template_id?: string;
  scheduled_at?: string;
  created_at: string;
  updated_at: string;
}

export interface EmailSent {
  id: string;
  subject: string;
  content: string;
  recipients: EmailRecipient[];
  attachments: EmailAttachment[];
  sent_at: string;
  status: 'sent' | 'failed' | 'pending';
  error_message?: string;
}

export interface EmailComposerState {
  subject: string;
  content: string;
  recipients: EmailRecipient[];
  attachments: EmailAttachment[];
  template_id?: string;
  scheduled_at?: string;
  is_draft: boolean;
}

export interface EmailStats {
  total_sent: number;
  total_drafts: number;
  total_templates: number;
  sent_today: number;
  failed_today: number;
  pending: number;
}

export type EmailEditorMode = 'rich' | 'html' | 'plain';

export interface EmailValidation {
  subject: boolean;
  content: boolean;
  recipients: boolean;
  attachments: boolean;
  overall: boolean;
  errors: string[];
}