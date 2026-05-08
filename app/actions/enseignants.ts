'use server'

import { revalidatePath } from 'next/cache'
import { getSession } from '@/app/lib/session'
import { addEnseignant, updateEnseignant, deleteEnseignant } from '@/app/lib/db'

export type ActionState = { message: string; success: boolean } | undefined

async function checkAuth() {
  const session = await getSession()
  if (!session) throw new Error('Non autorisé')
}

export async function createEnseignant(state: ActionState, formData: FormData): Promise<ActionState> {
  await checkAuth()

  const nom = (formData.get('nom') as string)?.trim()
  const nbheures = parseFloat(formData.get('nbheures') as string)
  const tauxhoraire = parseFloat(formData.get('tauxhoraire') as string)

  if (!nom || isNaN(nbheures) || isNaN(tauxhoraire) || nbheures <= 0 || tauxhoraire <= 0) {
    return { message: 'Insertion échouée : données invalides.', success: false }
  }

  try {
    addEnseignant({ id: Date.now().toString(), nom, nbheures, tauxhoraire })
    revalidatePath('/dashboard/liste')
    revalidatePath('/dashboard/bilan')
    return { message: 'Insertion réussie', success: true }
  } catch {
    return { message: 'Insertion échouée', success: false }
  }
}

export async function modifierEnseignant(state: ActionState, formData: FormData): Promise<ActionState> {
  await checkAuth()

  const id = formData.get('id') as string
  const nom = (formData.get('nom') as string)?.trim()
  const nbheures = parseFloat(formData.get('nbheures') as string)
  const tauxhoraire = parseFloat(formData.get('tauxhoraire') as string)

  if (!id || !nom || isNaN(nbheures) || isNaN(tauxhoraire) || nbheures <= 0 || tauxhoraire <= 0) {
    return { message: 'Modification échouée : données invalides.', success: false }
  }

  try {
    const ok = updateEnseignant(id, { nom, nbheures, tauxhoraire })
    revalidatePath('/dashboard/liste')
    revalidatePath('/dashboard/bilan')
    return ok
      ? { message: 'Modification réussie', success: true }
      : { message: 'Modification échouée : enseignant introuvable.', success: false }
  } catch {
    return { message: 'Modification échouée', success: false }
  }
}

export async function supprimerEnseignant(state: ActionState, formData: FormData): Promise<ActionState> {
  await checkAuth()

  const id = formData.get('id') as string
  if (!id) return { message: 'Suppression échouée : identifiant manquant.', success: false }

  try {
    const ok = deleteEnseignant(id)
    revalidatePath('/dashboard/liste')
    revalidatePath('/dashboard/bilan')
    return ok
      ? { message: 'Suppression réussie', success: true }
      : { message: 'Suppression échouée : enseignant introuvable.', success: false }
  } catch {
    return { message: 'Suppression échouée', success: false }
  }
}
