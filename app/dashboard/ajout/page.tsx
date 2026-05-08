'use client'

import { useActionState } from 'react'
import { createEnseignant } from '@/app/actions/enseignants'

export default function AjoutPage() {
  const [state, action, pending] = useActionState(createEnseignant, undefined)

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Header carte */}
        <div className="bg-linear-to-r from-emerald-500 to-teal-600 px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">Nouvel enseignant</h3>
              <p className="text-emerald-100 text-sm">Remplissez les informations ci-dessous</p>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <form action={action} className="px-8 py-6 space-y-5">
          <div>
            <label htmlFor="nom" className="block text-sm font-semibold text-gray-700 mb-1.5">
              Nom complet
            </label>
            <input
              id="nom" name="nom" type="text" required
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition bg-gray-50/50"
              placeholder="Ex : Jean Dupont"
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
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition bg-gray-50/50 pr-12"
                  placeholder="40"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">h</span>
              </div>
            </div>
            <div>
              <label htmlFor="tauxhoraire" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Taux horaire
              </label>
              <div className="relative">
                <input
                  id="tauxhoraire" name="tauxhoraire" type="number" min="1" step="0.01" required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition bg-gray-50/50 pr-12"
                  placeholder="15000"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">Ar</span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 text-sm text-emerald-700">
            <span className="font-semibold">Salaire calculé :</span> nbheures × taux horaire
          </div>

          <button
            type="submit" disabled={pending}
            className="w-full bg-linear-to-r from-emerald-500 to-teal-600 text-white py-3 px-6 rounded-xl
              hover:from-emerald-600 hover:to-teal-700 disabled:opacity-60 font-semibold text-base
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
            ) : 'Ajouter l\'enseignant'}
          </button>

          {state && (
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
              state.success
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              <span>{state.success ? '✓' : '✗'}</span>
              {state.message}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
