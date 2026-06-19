'use client'
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { subscribeProjects, subscribeFeedback, updateFeedbackStatus, deleteFeedback } from '@/lib/firestore'
import { Feedback, Project, CATEGORY_LABELS, STATUS_LABELS, PRIORITY_COLORS, FeedbackStatus, FeedbackCategory } from '@/types'

const STATUS_ORDER: FeedbackStatus[] = ['new', 'reviewing', 'in_progress', 'done', 'rejected']

export default function DashboardPage() {
  const { user } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([])
  const [catFilter, setCatFilter] = useState<FeedbackCategory | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<FeedbackStatus | 'all'>('all')

  useEffect(() => {
    if (!user) return
    return subscribeProjects(user.uid, ps => {
      setProjects(ps)
      if (!selectedProject && ps.length > 0) setSelectedProject(ps[0].id)
    })
  }, [user, selectedProject])

  useEffect(() => {
    if (!selectedProject) return
    return subscribeFeedback(selectedProject, setFeedbacks)
  }, [selectedProject])

  const filtered = feedbacks
    .filter(f => catFilter === 'all' || f.category === catFilter)
    .filter(f => statusFilter === 'all' || f.status === statusFilter)

  const byStatus = STATUS_ORDER.reduce((acc, s) => {
    acc[s] = feedbacks.filter(f => f.status === s).length
    return acc
  }, {} as Record<FeedbackStatus, number>)

  return (
    <div style={{ maxWidth: 1000 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 900, margin: '0 0 4px', letterSpacing: '-0.03em' }}>ダッシュボード</h1>
          {projects.length === 0 && (
            <p style={{ fontSize: 13, color: '#555', margin: 0 }}>
              <a href="/projects" style={{ color: '#f97316', textDecoration: 'none' }}>プロジェクトを追加</a>してウィジェットを設置しましょう
            </p>
          )}
        </div>
        {projects.length > 1 && (
          <select value={selectedProject ?? ''} onChange={e => setSelectedProject(e.target.value)}
            style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 8, padding: '8px 12px', color: '#f0f0f0', fontSize: 13 }}>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10, marginBottom: 28 }}>
        {STATUS_ORDER.map(s => (
          <div key={s} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 10, padding: '14px 16px', cursor: 'pointer', opacity: statusFilter === s ? 1 : 0.8 }}
            onClick={() => setStatusFilter(statusFilter === s ? 'all' : s)}>
            <p style={{ fontSize: 22, fontWeight: 900, margin: '0 0 4px' }}>{byStatus[s]}</p>
            <p style={{ fontSize: 11, color: '#666', margin: 0 }}>{STATUS_LABELS[s]}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {(['all', 'bug', 'feature', 'question', 'other'] as const).map(cat => (
          <button key={cat} onClick={() => setCatFilter(cat)}
            style={{ fontSize: 12, padding: '5px 12px', background: catFilter === cat ? 'rgba(249,115,22,0.15)' : '#1a1a1a', border: catFilter === cat ? '1px solid #f97316' : '1px solid #2a2a2a', borderRadius: 20, color: catFilter === cat ? '#f97316' : '#888', cursor: 'pointer', fontWeight: catFilter === cat ? 700 : 400 }}>
            {cat === 'all' ? 'すべて' : CATEGORY_LABELS[cat]}（{cat === 'all' ? feedbacks.length : feedbacks.filter(f => f.category === cat).length}）
          </button>
        ))}
      </div>

      {/* Feedback list */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#444' }}>
          {feedbacks.length === 0 ? 'フィードバックがまだありません' : 'フィルター条件に一致するフィードバックがありません'}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(fb => (
            <div key={fb.id} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 12, padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 11, background: '#2a2a2a', color: '#aaa', padding: '2px 8px', borderRadius: 4 }}>{CATEGORY_LABELS[fb.category]}</span>
                    <span style={{ fontSize: 11, color: PRIORITY_COLORS[fb.priority], fontWeight: 600 }}>{fb.priority.toUpperCase()}</span>
                    <span style={{ fontSize: 11, color: '#555', marginLeft: 'auto' }}>👍 {fb.votes}</span>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 700, margin: '0 0 4px', color: '#f0f0f0' }}>{fb.title}</p>
                  <p style={{ fontSize: 13, color: '#777', margin: '0 0 8px', lineHeight: 1.5 }}>{fb.description}</p>
                  {fb.aiSummary && (
                    <p style={{ fontSize: 12, color: '#f97316', margin: '0 0 8px', background: 'rgba(249,115,22,0.06)', padding: '6px 10px', borderRadius: 6 }}>
                      🤖 {fb.aiSummary}
                    </p>
                  )}
                  {fb.email && <p style={{ fontSize: 11, color: '#555', margin: 0 }}>{fb.email}</p>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
                  <select value={fb.status} onChange={e => updateFeedbackStatus(fb.id, e.target.value as FeedbackStatus)}
                    style={{ background: '#111', border: '1px solid #2a2a2a', borderRadius: 6, padding: '4px 8px', color: '#f0f0f0', fontSize: 11, cursor: 'pointer' }}>
                    {STATUS_ORDER.map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
                  </select>
                  <button onClick={() => confirm('削除しますか？') && deleteFeedback(fb.id)}
                    style={{ fontSize: 11, color: '#555', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>削除</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
