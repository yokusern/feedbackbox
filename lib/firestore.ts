import {
  doc, getDoc, setDoc, updateDoc, addDoc, deleteDoc,
  collection, query, where, orderBy, onSnapshot,
  serverTimestamp, Timestamp, DocumentData, increment,
} from 'firebase/firestore'
import { db } from './firebase'
import { Feedback, Project, UserProfile, FeedbackStatus, FeedbackPriority } from '@/types'

function toFeedback(id: string, d: DocumentData): Feedback {
  return {
    id, projectId: d.projectId ?? '',
    category: d.category ?? 'other', title: d.title ?? '',
    description: d.description ?? '', email: d.email ?? null,
    status: d.status ?? 'new', priority: d.priority ?? 'medium',
    votes: d.votes ?? 0, aiSummary: d.aiSummary ?? null,
    createdAt: d.createdAt instanceof Timestamp ? d.createdAt.toDate().toISOString() : '',
  }
}

function toProject(id: string, d: DocumentData): Project {
  return {
    id, userId: d.userId ?? '', name: d.name ?? '', url: d.url ?? '',
    widgetColor: d.widgetColor ?? '#f97316', feedbackCount: d.feedbackCount ?? 0,
    createdAt: d.createdAt instanceof Timestamp ? d.createdAt.toDate().toISOString() : '',
  }
}

// UserProfile
export async function ensureProfile(uid: string, email: string, displayName: string) {
  const ref = doc(db, 'fb_users', uid)
  const snap = await getDoc(ref)
  if (!snap.exists()) {
    await setDoc(ref, { uid, email, displayName, plan: 'free', stripeCustomerId: null, createdAt: serverTimestamp() })
  }
}

export function subscribeProfile(uid: string, cb: (p: UserProfile | null) => void, onError?: () => void) {
  return onSnapshot(
    doc(db, 'fb_users', uid),
    snap => {
      if (!snap.exists()) { cb(null); return }
      const d = snap.data()
      cb({ uid: d.uid, email: d.email, displayName: d.displayName, plan: d.plan ?? 'free', stripeCustomerId: d.stripeCustomerId ?? null, createdAt: d.createdAt instanceof Timestamp ? d.createdAt.toDate().toISOString() : '' })
    },
    () => { cb(null); onError?.() },
  )
}

// Projects
export function subscribeProjects(uid: string, cb: (p: Project[]) => void) {
  return onSnapshot(
    query(collection(db, 'fb_projects'), where('userId', '==', uid), orderBy('createdAt', 'desc')),
    snap => cb(snap.docs.map(d => toProject(d.id, d.data()))),
    () => cb([]),
  )
}

export async function createProject(uid: string, data: { name: string; url: string; widgetColor: string }) {
  return addDoc(collection(db, 'fb_projects'), { ...data, userId: uid, feedbackCount: 0, createdAt: serverTimestamp() })
}

export async function deleteProject(projectId: string) {
  return deleteDoc(doc(db, 'fb_projects', projectId))
}

// Feedback
export function subscribeFeedback(projectId: string, cb: (f: Feedback[]) => void) {
  return onSnapshot(
    query(collection(db, 'fb_feedback'), where('projectId', '==', projectId), orderBy('createdAt', 'desc')),
    snap => cb(snap.docs.map(d => toFeedback(d.id, d.data()))),
    () => cb([]),
  )
}

export async function updateFeedbackStatus(feedbackId: string, status: FeedbackStatus) {
  return updateDoc(doc(db, 'fb_feedback', feedbackId), { status })
}

export async function updateFeedbackPriority(feedbackId: string, priority: FeedbackPriority) {
  return updateDoc(doc(db, 'fb_feedback', feedbackId), { priority })
}

export async function deleteFeedback(feedbackId: string) {
  return deleteDoc(doc(db, 'fb_feedback', feedbackId))
}

export async function voteFeedback(feedbackId: string) {
  return updateDoc(doc(db, 'fb_feedback', feedbackId), { votes: increment(1) })
}
