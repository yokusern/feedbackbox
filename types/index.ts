export type FeedbackCategory = 'bug' | 'feature' | 'question' | 'other'
export type FeedbackStatus = 'new' | 'reviewing' | 'in_progress' | 'done' | 'rejected'
export type FeedbackPriority = 'low' | 'medium' | 'high' | 'critical'
export type Plan = 'free' | 'pro' | 'team'

export interface Feedback {
  id: string
  projectId: string
  category: FeedbackCategory
  title: string
  description: string
  email: string | null
  status: FeedbackStatus
  priority: FeedbackPriority
  votes: number
  aiSummary: string | null
  createdAt: string
}

export interface Project {
  id: string
  userId: string
  name: string
  url: string
  widgetColor: string
  feedbackCount: number
  createdAt: string
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  plan: Plan
  stripeCustomerId: string | null
  createdAt: string
}

export const CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  bug: 'バグ報告', feature: '機能要望', question: '質問', other: 'その他',
}

export const STATUS_LABELS: Record<FeedbackStatus, string> = {
  new: '新規', reviewing: '確認中', in_progress: '対応中', done: '完了', rejected: '却下',
}

export const PRIORITY_COLORS: Record<FeedbackPriority, string> = {
  low: '#666', medium: '#f97316', high: '#f87171', critical: '#ef4444',
}

export const FREE_PROJECT_LIMIT = 1
export const FREE_FEEDBACK_LIMIT = 50
