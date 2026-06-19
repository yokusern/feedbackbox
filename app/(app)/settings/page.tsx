'use client'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'

export default function SettingsPage() {
  const { user, profile } = useAuth()

  return (
    <div style={{ maxWidth: 600 }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, margin: '0 0 28px', letterSpacing: '-0.03em' }}>設定</h1>
      <div style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 14, padding: 28, marginBottom: 20 }}>
        <h2 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 16px', color: '#aaa' }}>アカウント</h2>
        <p style={{ fontSize: 14, color: '#f0f0f0', margin: '0 0 4px' }}>{user?.displayName}</p>
        <p style={{ fontSize: 13, color: '#666', margin: 0 }}>{user?.email}</p>
      </div>
      <div style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 14, padding: 28 }}>
        <h2 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 16px', color: '#aaa' }}>プラン</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: 18, fontWeight: 800, color: profile?.plan === 'free' ? '#888' : '#f97316' }}>
              {profile?.plan === 'free' ? 'Free' : 'Pro'}
            </span>
            <p style={{ fontSize: 12, color: '#555', margin: '4px 0 0' }}>
              {profile?.plan === 'free' ? '1プロジェクト・50件/月' : 'プロジェクト無制限・AI分類'}
            </p>
          </div>
          {profile?.plan === 'free' && (
            <Link href="/" style={{ fontSize: 13, padding: '8px 16px', background: '#f97316', color: '#fff', borderRadius: 8, textDecoration: 'none', fontWeight: 700 }}>
              Proにアップグレード
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
