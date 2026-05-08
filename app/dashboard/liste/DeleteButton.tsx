'use client'

import { useActionState } from 'react'
import { supprimerEnseignant } from '@/app/actions/enseignants'

export default function DeleteButton({ id, nom }: { id: string; nom: string }) {
  const [state, action, pending] = useActionState(supprimerEnseignant, undefined)

  return (
    <div>
      <form action={action}>
        <input type="hidden" name="id" value={id} />
        <button
          type="submit"
          disabled={pending || state?.success}
          onClick={(e) => {
            if (!confirm(`Supprimer "${nom}" ?`)) e.preventDefault()
          }}
          className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors font-semibold
            ${state?.success
              ? 'bg-emerald-50 text-emerald-600 cursor-default'
              : 'bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50'
            }`}
        >
          {pending ? (
            <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : state?.success ? (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Supprimé
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
              Supprimer
            </>
          )}
        </button>
      </form>
      {state && !state.success && (
        <p className="text-xs text-red-500 mt-1 max-w-30">{state.message}</p>
      )}
    </div>
  )
}
