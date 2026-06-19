import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/hooks/useAuth'

export const metadata: Metadata = {
  title: 'FeedbackBox — ユーザーの声をプロダクトに変える',
  description: '1行のスクリプトで自分のWebサービスにフィードバックウィジェットを設置。AIが自動分類・優先度付け。',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
