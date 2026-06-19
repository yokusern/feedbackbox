import { NextRequest } from 'next/server'
import { getAdminDb } from '@/lib/firebaseAdmin'
import Anthropic from '@anthropic-ai/sdk'
import { FeedbackCategory, FeedbackPriority } from '@/types'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY || 'placeholder' })

async function classifyFeedback(title: string, description: string): Promise<{ category: FeedbackCategory; priority: FeedbackPriority; aiSummary: string | null }> {
  try {
    const msg = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 200,
      messages: [{
        role: 'user',
        content: `フィードバックを分析してください。

タイトル: ${title}
内容: ${description}

以下のJSON形式で返答してください（他のテキストなし）:
{"category":"bug|feature|question|other","priority":"low|medium|high|critical","summary":"10文字以内の日本語要約"}`,
      }],
    })
    const text = msg.content[0].type === 'text' ? msg.content[0].text : ''
    const jsonMatch = text.indexOf('{')
    const jsonStr = jsonMatch >= 0 ? text.slice(jsonMatch, text.lastIndexOf('}') + 1) : '{}'
    const parsed = JSON.parse(jsonStr || '{}')
    return {
      category: parsed.category || 'other',
      priority: parsed.priority || 'medium',
      aiSummary: parsed.summary || null,
    }
  } catch {
    return { category: 'other', priority: 'medium', aiSummary: null }
  }
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin') || ''
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  }

  const { projectId, title, description, email } = await req.json().catch(() => ({}))
  if (!projectId || !title?.trim() || !description?.trim()) {
    return Response.json({ error: 'projectId, title, description は必須です' }, { status: 400, headers })
  }

  // Verify project exists
  const projectDoc = await getAdminDb().collection('fb_projects').doc(projectId).get()
  if (!projectDoc.exists) {
    return Response.json({ error: 'プロジェクトが見つかりません' }, { status: 404, headers })
  }

  const { category, priority, aiSummary } = await classifyFeedback(title, description)

  const ref = await getAdminDb().collection('fb_feedback').add({
    projectId,
    category,
    title: title.trim(),
    description: description.trim(),
    email: email?.trim() || null,
    status: 'new',
    priority,
    votes: 0,
    aiSummary,
    createdAt: new Date(),
  })

  await getAdminDb().collection('fb_projects').doc(projectId).update({
    feedbackCount: projectDoc.data()!.feedbackCount + 1,
  })

  return Response.json({ ok: true, id: ref.id }, { headers })
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
