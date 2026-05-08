'use server'

import { redirect } from 'next/navigation'
import { findUser, addUser } from '@/app/lib/db'
import { createSession, deleteSession } from '@/app/lib/session'

export type AuthState = { message: string; success: boolean } | undefined

export async function login(state: AuthState, formData: FormData): Promise<AuthState> {
  const username = (formData.get('username') as string)?.trim()
  const password = formData.get('password') as string

  if (!username || !password) {
    return { message: 'Veuillez remplir tous les champs.', success: false }
  }

  const user = findUser(username)
  if (!user || user.password !== password) {
    return { message: "Nom d'utilisateur ou mot de passe incorrect.", success: false }
  }

  await createSession(user.id, user.username)
  redirect('/dashboard')
}

export async function register(state: AuthState, formData: FormData): Promise<AuthState> {
  const username = (formData.get('username') as string)?.trim()
  const password = formData.get('password') as string
  const confirm = formData.get('confirm') as string

  if (!username || !password || !confirm) {
    return { message: 'Veuillez remplir tous les champs.', success: false }
  }
  if (username.length < 3) {
    return { message: "Le nom d'utilisateur doit contenir au moins 3 caractères.", success: false }
  }
  if (password.length < 4) {
    return { message: 'Le mot de passe doit contenir au moins 4 caractères.', success: false }
  }
  if (password !== confirm) {
    return { message: 'Les mots de passe ne correspondent pas.', success: false }
  }
  if (findUser(username)) {
    return { message: "Ce nom d'utilisateur est déjà pris.", success: false }
  }

  const id = Date.now().toString()
  addUser({ id, username, password })
  await createSession(id, username)
  redirect('/dashboard')
}

export async function logout(): Promise<void> {
  await deleteSession()
  redirect('/login')
}
