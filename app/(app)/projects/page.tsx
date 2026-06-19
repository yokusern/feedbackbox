'use client'
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { subscribeProjects, createProject, deleteProject } from '@/lib/firestore'
import { Project, FREE_PROJECT_LIMIT } from '@/types'

export default function ProjectsPage() {
  const { user, profile } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [form, setForm] = useState({ name: '', url: '', widgetColor: '#f97316' })
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const isPro = profile?.plan !== 'free'

  useEffect(() => {
    if (!user) return
    return subscribeProjects(user.uid, setProjects)
  }, [user])

  const save = async () => {
    if (!user || !form.name.trim()) return
    if (!isPro && projects.length >= FREE_PROJECT_LIMIT) {
      alert(`Freeプランは${FREE_PROJECT_LIMIT}プロジェクトまでです。Proにアップグレードしてください。`)
      return
    }
    setSaving(true)
    try { await createProject(user.uid, form); setForm({ name: '', url: '', widgetColor: '#f97316' }) }
    finally { setSaving(false) }
  }

  const snippet = (projectId: string) =>
    `<script src="https://feedbackbox.vercel.app/widget.js" data-project-id="${projectId}"></script>`

  const copy = (projectId: string) => {
    navigator.clipboard.writeText(snippet(projectId))
    setCopied(projectId)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div style={{ maxWidth: 800 }}>
      <h1 style={{ fontSize: 22, fontWeight: 900, margin: '0 0 28px', letterSpacing: '-0.03em' }}>プロジェクト</h1>

      {/* Add form */}
      <div style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 14, padding: 24, marginBottom: 32 }}>
        <h2 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 20px', color: '#aaa' }}>新規プロジェクト追加</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 5 }}>プロジェクト名 *</label>
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="例：MyApp" style={{ width: '100%', background: '#111', border: '1px solid #2a2a2a', borderRadius: 8, padding: '9px 12px', color: '#f0f0f0', fontSize: 14, boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 5 }}>サービスURL</label>
            <input value={form.url} onChange={e => setForm(f => ({ ...f, url: e.target.value }))}
              placeholder="https://myapp.vercel.app" style={{ width: '100%', background: '#111', border: '1px solid #2a2a2a', borderRadius: 8, padding: '9px 12px', color: '#f0f0f0', fontSize: 14, boxSizing: 'border-box' }} />
          </div>
        </div>
        <button onClick={save} disabled={saving}
          style={{ padding: '10px 20px', background: '#f97316', border: 'none', color: '#fff', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>
          {saving ? '追加中...' : '＋ 追加'}
        </button>
      </div>

      {/* Project list */}
      {projects.length === 0 ? (
        <p style={{ color: '#444', textAlign: 'center', padding: '40px 0' }}>まだプロジェクトがありません</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {projects.map(p => (
            <div key={p.id} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 800, margin: '0 0 3px' }}>{p.name}</h3>
                  {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#555', textDecoration: 'none' }}>{p.url}</a>}
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: '#aaa' }}>{p.feedbackCount}件</span>
                  <button onClick={() => confirm('削除しますか？') && deleteProject(p.id)}
                    style={{ fontSize: 12, padding: '4px 10px', background: 'transparent', border: '1px solid #555', color: '#666', borderRadius: 6, cursor: 'pointer' }}>削除</button>
                </div>
              </div>
              <div>
                <p style={{ fontSize: 12, color: '#666', marginBottom: 8 }}>設置用スクリプト（HTMLに貼り付け）</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <code style={{ flex: 1, background: '#111', border: '1px solid #2a2a2a', borderRadius: 6, padding: '8px 12px', fontSize: 11, color: '#aaa', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {snippet(p.id)}
                  </code>
                  <button onClick={() => copy(p.id)}
                    style={{ padding: '8px 14px', background: copied === p.id ? '#4ade80' : '#2a2a2a', border: 'none', color: copied === p.id ? '#111' : '#aaa', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {copied === p.id ? '✓ コピー済み' : 'コピー'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
