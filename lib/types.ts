export type Priority = 'low' | 'medium' | 'high'
export type TaskStatus = 'queued' | 'in_progress' | 'done' | 'cancelled'
export type InvoiceStatus = 'unpaid' | 'paid'

export interface Profile {
  id: string
  full_name: string | null
  email: string | null
  is_admin: boolean
  slack_channel: string | null
  created_at: string
}

export interface Task {
  id: string
  client_id: string
  title: string
  description: string | null
  category: string | null
  priority: Priority
  status: TaskStatus
  created_at: string
  updated_at: string
  profiles?: Profile
}

export interface LineItem {
  description: string
  amount: number
}

export interface Invoice {
  id: string
  client_id: string
  title: string
  amount: number
  due_date: string | null
  status: InvoiceStatus
  stripe_payment_link: string | null
  line_items: LineItem[] | null
  paid_at: string | null
  created_at: string
  profiles?: Profile
}
