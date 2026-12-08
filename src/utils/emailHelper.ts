import { BUSINESS_EMAIL } from '../data/travelData';

export interface EmailDraftParams {
  to?: string;
  subject: string;
  body: string;
}

export function buildMailtoUrl({ to = BUSINESS_EMAIL, subject, body }: EmailDraftParams): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGmailWebUrl({ to = BUSINESS_EMAIL, subject, body }: EmailDraftParams): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function openUserMailClient(draft: EmailDraftParams): void {
  const mailtoUrl = buildMailtoUrl(draft);
  const link = document.createElement('a');
  link.href = mailtoUrl;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
