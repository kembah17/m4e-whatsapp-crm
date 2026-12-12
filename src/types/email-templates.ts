// ============================================================
// Email Template Types
// ============================================================

export type EmailTemplateCategory =
  | 'reactivation'
  | 'nurture'
  | 'welcome'
  | 'promotion'
  | 'notification'
  | 'follow_up'
  | 'feedback'
  | 'appointment'
  | 'payment'
  | 'general'

export const EMAIL_TEMPLATE_CATEGORIES: { value: EmailTemplateCategory; label: string }[] = [
  { value: 'reactivation', label: 'Reactivation' },
  { value: 'nurture', label: 'Nurture' },
  { value: 'welcome', label: 'Welcome' },
  { value: 'promotion', label: 'Promotion' },
  { value: 'notification', label: 'Notification' },
  { value: 'follow_up', label: 'Follow-up' },
  { value: 'feedback', label: 'Feedback' },
  { value: 'appointment', label: 'Appointment' },
  { value: 'payment', label: 'Payment' },
  { value: 'general', label: 'General' },
]

export interface EmailTemplate {
  id: string
  account_id: string | null
  name: string
  category: EmailTemplateCategory
  subject: string
  html_body: string
  text_body: string | null
  variables: string[]
  is_preset: boolean
  is_active: boolean
  usage_count: number
  last_used_at: string | null
  created_at: string
  updated_at: string
}

export type EmailTemplateInsert = Omit<
  EmailTemplate,
  'id' | 'usage_count' | 'last_used_at' | 'created_at' | 'updated_at'
>

export type EmailTemplateUpdate = Partial<
  Pick<EmailTemplate, 'name' | 'category' | 'subject' | 'html_body' | 'text_body' | 'variables' | 'is_active'>
>
