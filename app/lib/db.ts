import fs from 'fs'
import path from 'path'

export type User = { id: string; username: string; password: string }
export type Enseignant = { id: string; nom: string; nbheures: number; tauxhoraire: number }

const DATA_DIR = path.join(process.cwd(), 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')
const ENSEIGNANTS_FILE = path.join(DATA_DIR, 'enseignants.json')

function readJSON<T>(filePath: string): T[] {
  try {
    const content = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(content) as T[]
  } catch {
    return []
  }
}

function writeJSON<T>(filePath: string, data: T[]): void {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

// Users
export function getUsers(): User[] {
  return readJSON<User>(USERS_FILE)
}

export function findUser(username: string): User | undefined {
  return getUsers().find(u => u.username === username)
}

export function findUserById(id: string): User | undefined {
  return getUsers().find(u => u.id === id)
}

export function addUser(user: User): void {
  const users = getUsers()
  users.push(user)
  writeJSON(USERS_FILE, users)
}

// Enseignants
export function getEnseignants(): Enseignant[] {
  return readJSON<Enseignant>(ENSEIGNANTS_FILE)
}

export function findEnseignantById(id: string): Enseignant | undefined {
  return getEnseignants().find(e => e.id === id)
}

export function addEnseignant(e: Enseignant): void {
  const list = getEnseignants()
  list.push(e)
  writeJSON(ENSEIGNANTS_FILE, list)
}

export function updateEnseignant(id: string, data: Partial<Omit<Enseignant, 'id'>>): boolean {
  const list = getEnseignants()
  const idx = list.findIndex(e => e.id === id)
  if (idx === -1) return false
  list[idx] = { ...list[idx], ...data }
  writeJSON(ENSEIGNANTS_FILE, list)
  return true
}

export function deleteEnseignant(id: string): boolean {
  const list = getEnseignants()
  const idx = list.findIndex(e => e.id === id)
  if (idx === -1) return false
  list.splice(idx, 1)
  writeJSON(ENSEIGNANTS_FILE, list)
  return true
}
