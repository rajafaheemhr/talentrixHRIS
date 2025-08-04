// Communication Module Types

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'interview_invitation' | 'application_received' | 'rejection' | 'offer' | 'custom';
  variables: string[];
}

export interface EmailRequest {
  to: string;
  subject: string;
  body: string;
  templateId?: string;
  variables?: Record<string, string>;
}

export interface WhatsAppMessage {
  to: string;
  message: string;
  templateName?: string;
  variables?: Record<string, string>;
}

export interface CommunicationLog {
  id: string;
  candidateId: string;
  type: 'email' | 'whatsapp' | 'phone' | 'sms';
  subject?: string;
  message: string;
  status: 'sent' | 'delivered' | 'failed' | 'pending';
  sentBy: string;
  sentAt: Date;
}