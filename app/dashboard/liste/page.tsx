import Link from 'next/link'
import { getEnseignants } from '@/app/lib/db'
import DeleteButton from './DeleteButton'

export default function ListePage() {
  const enseignants = getEnseignants()

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-gray-500 text-sm">
          {enseignants.length} enseignant{enseignants.length !== 1 ? 's' : ''} enregistré{enseignants.length !== 1 ? 's' : ''}
        </p>
        <Link
          href="/dashboard/ajout"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Ajouter
        </Link>
      </div>

      {enseignants.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
          </div>
          <h3 className="text-gray-700 font-semibold mb-1">Aucun enseignant</h3>
          <p className="text-gray-400 text-sm mb-4">Commencez par ajouter votre premier enseignant.</p>
          <Link
            href="/dashboard/ajout"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
          >
            Ajouter le premier enseignant
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wide">Nom</th>
                  <th className="text-right px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wide">Nb Heures</th>
                  <th className="text-right px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wide">Taux / h</th>
                  <th className="text-right px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wide">Salaire</th>
                  <th className="text-center px-6 py-4 font-semibold text-gray-500 text-xs uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {enseignants.map((e) => {
                  const salaire = e.nbheures * e.tauxhoraire
                  return (
                    <tr key={e.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                            {e.nom.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-semibold text-gray-800">{e.nom}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-600">
                        <span className="bg-gray-100 px-2.5 py-1 rounded-lg text-xs font-medium">{e.nbheures} h</span>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-600">
                        {e.tauxhoraire.toLocaleString('fr-FR')} Ar
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-bold text-emerald-600 text-base">
                          {salaire.toLocaleString('fr-FR')}
                          <span className="text-xs font-medium text-emerald-500 ml-1">Ar</span>
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/dashboard/liste/edit/${e.id}`}
                            className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-xs px-3 py-1.5 rounded-lg transition-colors font-semibold"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                            </svg>
                            Modifier
                          </Link>
                          <DeleteButton id={e.id} nom={e.nom} />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50 border-t-2 border-gray-200">
                  <td className="px-6 py-4 font-bold text-gray-700" colSpan={3}>
                    Total masse salariale
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-600 text-base">
                    {enseignants.reduce((s, e) => s + e.nbheures * e.tauxhoraire, 0).toLocaleString('fr-FR')}
                    <span className="text-xs font-medium text-emerald-500 ml-1">Ar</span>
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
