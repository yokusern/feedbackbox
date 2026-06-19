import Link from 'next/link'

export default function LandingPage() {
  const snippet = `<script src="https://feedbackbox.vercel.app/widget.js"
  data-project-id="YOUR_PROJECT_ID">
</script>`

  return (
    <main style={{ minHeight: '100vh', background: '#0f0f0f', color: '#f0f0f0' }}>

      {/* NAV */}
      <nav style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 900, fontSize: 20, letterSpacing: '-0.04em' }}>
          <span style={{ color: '#f97316' }}>Feedback</span>Box
        </span>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <a href="#pricing" style={{ fontSize: 14, color: '#888', textDecoration: 'none' }}>料金</a>
          <Link href="/auth" style={{ fontSize: 14, padding: '8px 20px', background: '#f97316', color: '#fff', borderRadius: 8, textDecoration: 'none', fontWeight: 700 }}>
            無料で試す →
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 800, margin: '0 auto', padding: '80px 32px 60px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#f97316', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', padding: '5px 14px', borderRadius: 20, marginBottom: 28 }}>
          Canny の 1/10 の価格 · 日本語特化 · AI自動分類
        </div>
        <h1 style={{ fontSize: 'clamp(36px,7vw,64px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05, margin: '0 0 24px' }}>
          ユーザーの声を<br />
          <span style={{ color: '#f97316' }}>プロダクトに変える。</span>
        </h1>
        <p style={{ fontSize: 17, color: '#aaa', lineHeight: 1.7, margin: '0 0 40px', maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>
          1行のスクリプトで自分のWebサービスに<br />フィードバックウィジェットを設置。
        </p>

        {/* Code snippet */}
        <div style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 12, padding: '16px 20px', marginBottom: 32, textAlign: 'left', fontFamily: 'monospace', fontSize: 13, color: '#aaa', whiteSpace: 'pre' }}>
          {snippet}
        </div>

        <Link href="/auth" style={{ display: 'inline-block', padding: '14px 32px', background: '#f97316', color: '#fff', borderRadius: 12, textDecoration: 'none', fontWeight: 800, fontSize: 16 }}>
          無料で設置する
        </Link>
      </section>

      {/* FEATURES */}
      <section style={{ background: '#111', padding: '72px 32px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ fontSize: 28, fontWeight: 900, textAlign: 'center', margin: '0 0 48px', letterSpacing: '-0.03em' }}>3つの機能</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {[
              { icon: '💬', title: 'ウィジェット設置', desc: '1行のタグを貼るだけ。フローティングボタン → フィードバックフォームが即座に使えるように。カテゴリ選択・スクリーンショット対応。' },
              { icon: '🤖', title: 'AIが自動分類', desc: 'Claude AIがフィードバックを「バグ報告・機能要望・質問」に自動分類。重要度も自動判定。類似フィードバックの自動検出も。' },
              { icon: '📋', title: 'ダッシュボード管理', desc: 'カテゴリ別フィルター・ステータス管理（新規→確認中→対応中→完了）。フィードバック数のトレンドグラフも確認できます。' },
            ].map(f => (
              <div key={f.title} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 16, padding: 28 }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 800, margin: '0 0 12px' }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: '#888', lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section style={{ maxWidth: 700, margin: '0 auto', padding: '72px 32px' }}>
        <h2 style={{ fontSize: 28, fontWeight: 900, textAlign: 'center', margin: '0 0 40px', letterSpacing: '-0.03em' }}>競合との比較</h2>
        <div style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 16, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #2a2a2a' }}>
                {['', 'Canny', 'Featurebase', 'FeedbackBox'].map((h, i) => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: i === 0 ? 'left' : 'center', color: i === 3 ? '#f97316' : '#888', fontWeight: i === 3 ? 800 : 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['価格', '$79/月', '$49/月', '¥980/月'],
                ['日本語UI', '✗', '✗', '✓'],
                ['AI自動分類', '✗', '△', '✓'],
                ['1行設置', '✗', '△', '✓'],
              ].map(row => (
                <tr key={row[0]} style={{ borderBottom: '1px solid #1e1e1e' }}>
                  {row.map((cell, i) => (
                    <td key={i} style={{ padding: '12px 16px', textAlign: i === 0 ? 'left' : 'center', color: i === 3 ? '#f0f0f0' : i === 0 ? '#aaa' : '#666' }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ maxWidth: 700, margin: '0 auto', padding: '0 32px 80px' }}>
        <h2 style={{ fontSize: 28, fontWeight: 900, textAlign: 'center', margin: '0 0 40px', letterSpacing: '-0.03em' }}>料金</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[
            { plan: 'Free', price: '¥0', features: ['1プロジェクト', 'フィードバック50件/月', 'ウィジェット'], cta: '無料で始める', h: false },
            { plan: 'Pro', price: '¥980/月', features: ['プロジェクト無制限', 'フィードバック無制限', 'AIカテゴリ分類', '公開ロードマップ', 'カスタムブランド'], cta: 'Proで始める', h: true },
          ].map(p => (
            <div key={p.plan} style={{ background: p.h ? 'rgba(249,115,22,0.06)' : '#1a1a1a', border: p.h ? '2px solid #f97316' : '1px solid #2a2a2a', borderRadius: 16, padding: 28 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#888', margin: '0 0 8px' }}>{p.plan}</p>
              <p style={{ fontSize: 32, fontWeight: 900, margin: '0 0 24px', letterSpacing: '-0.03em' }}>{p.price}</p>
              <ul style={{ listStyle: 'none', margin: '0 0 24px', padding: 0 }}>
                {p.features.map(f => (
                  <li key={f} style={{ fontSize: 13, color: '#ddd', margin: '0 0 8px', display: 'flex', gap: 8 }}>
                    <span style={{ color: '#4ade80' }}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <Link href="/auth" style={{ display: 'block', textAlign: 'center', padding: '11px', background: p.h ? '#f97316' : '#2a2a2a', color: '#fff', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 13 }}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ borderTop: '1px solid #1a1a1a', padding: '24px 32px', textAlign: 'center' }}>
        <p style={{ fontSize: 12, color: '#444', margin: 0 }}>© 2026 YO-KO — Built with Claude Code</p>
      </footer>
    </main>
  )
}
