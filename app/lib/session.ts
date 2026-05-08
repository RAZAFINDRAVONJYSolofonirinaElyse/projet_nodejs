import { cookies } from 'next/headers'
import { findUserById } from './db'

export type Session = { userId: string; username: string }

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('session')?.value
  if (!sessionCookie) return null
  try {
    const decoded = JSON.parse(Buffer.from(sessionCookie, 'base64').toString('utf-8')) as Session
    if (!decoded.userId) return null
    const user = findUserById(decoded.userId)
    if (!user) return null
    return { userId: user.id, username: user.username }
  } catch {
    return null
  }
}

export async function createSession(userId: string, username: string): Promise<void> {
  const cookieStore = await cookies()
  const payload = Buffer.from(JSON.stringify({ userId, username })).toString('base64')
  cookieStore.set('session', payload, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  })
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}
