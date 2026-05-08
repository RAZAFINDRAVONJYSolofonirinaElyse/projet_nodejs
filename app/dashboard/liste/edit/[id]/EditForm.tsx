'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { modifierEnseignant } from '@/app/actions/enseignants'
import type { Enseignant } from '@/app/lib/db'

export default function EditForm({ enseignant }: { enseignant: Enseignant }) {
  const [state, action, pending] = useActionState(modifierEnseignant, undefined)

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-linear-to-r from-indigo-500 to-blue-600 px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">{enseignant.nom}</h3>
              <p className="text-indigo-100 text-sm">Modifier les informations</p>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <form action={action} className="px-8 py-6 space-y-5">
          <input type="hidden" name="id" value={enseignant.id} />

          <div>
            <label htmlFor="nom" className="block text-sm font-semibold text-gray-700 mb-1.5">
              Nom complet
            </label>
            <input
              id="nom" name="nom" type="text" required
              defaultValue={enseignant.nom}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-800
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="nbheures" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Nombre d&apos;heures
              </label>
              <div className="relative">
                <input
                  id="nbheures" name="nbheures" type="number" min="0.5" step="0.5" required
                  defaultValue={enseignant.nbheures}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-800 pr-10
                    focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50/50"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">h</span>
              </div>
            </div>
            <div>
              <label htmlFor="tauxhoraire" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Taux horaire
              </label>
              <div className="relative">
                <input
                  id="tauxhoraire" name="tauxhoraire" type="number" min="1" step="0.01" required
                  defaultValue={enseignant.tauxhoraire}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-800 pr-12
                    focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50/50"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">Ar</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="submit" disabled={pending}
              className="flex-1 bg-linear-to-r from-indigo-500 to-blue-600 text-white py-3 px-6 rounded-xl
                hover:from-indigo-600 hover:to-blue-700 disabled:opacity-60 font-semibold
                transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              {pending ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Enregistrement...
                </span>
              ) : 'Enregistrer les modifications'}
            </button>
            <Link
              href="/dashboard/liste"
              className="px-6 py-3 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 font-semibold transition-colors text-center"
            >
              Annuler
            </Link>
          </div>

          {state && (
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
              state.success
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              <span className="text-base">{state.success ? '✓' : '✗'}</span>
              <span>{state.message}</span>
              {state.success && (
                <Link href="/dashboard/liste" className="ml-auto text-emerald-600 underline font-semibold text-xs">
                  Retour à la liste
                </Link>
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
