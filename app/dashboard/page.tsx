import Link from 'next/link'
import { getEnseignants } from '@/app/lib/db'

const CHART_COLORS = [
  { hex: '#6366f1', tw: 'bg-indigo-500', label: 'Somme totale' },
  { hex: '#10b981', tw: 'bg-emerald-500', label: 'Salaire min' },
  { hex: '#ef4444', tw: 'bg-red-500', label: 'Salaire max' },
]

const ROW_COLORS = [
  { hex: '#6366f1', tw: 'bg-indigo-500' },
  { hex: '#10b981', tw: 'bg-emerald-500' },
  { hex: '#f59e0b', tw: 'bg-amber-500' },
  { hex: '#ef4444', tw: 'bg-red-500' },
  { hex: '#8b5cf6', tw: 'bg-violet-500' },
  { hex: '#06b6d4', tw: 'bg-cyan-500' },
  { hex: '#ec4899', tw: 'bg-pink-500' },
  { hex: '#84cc16', tw: 'bg-lime-500' },
]

function Histogramme({ data }: { data: { nom: string; salaire: number; hex: string }[] }) {
  if (data.length === 0) return null
  const maxSalaire = Math.max(...data.map(d => d.salaire))
  const chartH = 180
  const barW = 64
  const gap = 20
  const paddingL = 56
  const totalW = paddingL + data.length * (barW + gap) + gap

  return (
    <div className="overflow-x-auto">
      <svg width={totalW} height={chartH + 70} className="overflow-visible">
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = chartH - ratio * chartH
          const val = Math.round(ratio * maxSalaire)
          return (
            <g key={ratio}>
              <line x1={paddingL} y1={y} x2={totalW} y2={y} stroke="#f3f4f6" strokeWidth={1} />
              <text x={paddingL - 6} y={y + 4} textAnchor="end" fontSize={9} fill="#9ca3af">
                {val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}
              </text>
            </g>
          )
        })}
        {data.map((d, i) => {
          const barH = Math.max(4, (d.salaire / maxSalaire) * chartH)
          const x = paddingL + gap + i * (barW + gap)
          const y = chartH - barH
          return (
            <g key={i}>
              <rect x={x} y={y} width={barW} height={barH} fill={d.hex} rx={6} opacity={0.9} />
              <text x={x + barW / 2} y={y - 8} textAnchor="middle" fontSize={10} fill="#374151" fontWeight="600">
                {d.salaire >= 1000 ? `${(d.salaire / 1000).toFixed(0)}k` : d.salaire}
              </text>
              <text x={x + barW / 2} y={chartH + 20} textAnchor="middle" fontSize={11} fill="#6b7280" fontWeight="500">
                {d.nom}
              </text>
            </g>
          )
        })}
        <line x1={paddingL} y1={0} x2={paddingL} y2={chartH} stroke="#e5e7eb" strokeWidth={1} />
        <line x1={paddingL} y1={chartH} x2={totalW} y2={chartH} stroke="#e5e7eb" strokeWidth={1} />
      </svg>
    </div>
  )
}

function Camembert({ data }: { data: { nom: string; salaire: number; hex: string; tw: string }[] }) {
  if (data.length === 0) return null
  const total = data.reduce((s, d) => s + d.salaire, 0)
  const cx = 100
  const cy = 100
  const r = 85

  let currentAngle = -Math.PI / 2
  const slices = data.map((d) => {
    const angle = (d.salaire / total) * 2 * Math.PI
    const startAngle = currentAngle
    currentAngle += angle
    const endAngle = currentAngle
    const x1 = cx + r * Math.cos(startAngle)
    const y1 = cy + r * Math.sin(startAngle)
    const x2 = cx + r * Math.cos(endAngle)
    const y2 = cy + r * Math.sin(endAngle)
    const largeArc = angle > Math.PI ? 1 : 0
    const midAngle = startAngle + angle / 2
    const lx = cx + r * 0.62 * Math.cos(midAngle)
    const ly = cy + r * 0.62 * Math.sin(midAngle)
    const pct = Math.round((d.salaire / total) * 100)
    return {
      path: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`,
      lx, ly, pct,
      hex: d.hex,
      tw: d.tw,
      nom: d.nom,
    }
  })

  return (
    <div className="flex items-center gap-6 flex-wrap">
      <svg width={200} height={200} viewBox="0 0 200 200" className="shrink-0">
        {slices.map((s, i) => (
          <g key={i}>
            <path d={s.path} fill={s.hex} stroke="white" strokeWidth={2} />
            {s.pct >= 6 && (
              <text x={s.lx} y={s.ly} textAnchor="middle" dominantBaseline="middle"
                fontSize={10} fill="white" fontWeight="700">
                {s.pct}%
              </text>
            )}
          </g>
        ))}
      </svg>
      <ul className="space-y-2.5 flex-1 min-w-32">
        {slices.map((s, i) => (
          <li key={i} className="flex items-center gap-2 text-xs">
            <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${s.tw}`} />
            <span className="text-gray-700 font-medium">{s.nom}</span>
            <span className="text-gray-400 ml-auto shrink-0">{s.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function DashboardPage() {
  const enseignants = getEnseignants()
  const salaires = enseignants.map(e => e.nbheures * e.tauxhoraire)
  const total = salaires.reduce((s, v) => s + v, 0)
  const min = salaires.length > 0 ? Math.min(...salaires) : 0
  const max = salaires.length > 0 ? Math.max(...salaires) : 0

  const chartData = enseignants.length > 0
    ? CHART_COLORS.map((c, i) => ({
        nom: c.label,
        salaire: [total, min, max][i],
        hex: c.hex,
        tw: c.tw,
      }))
    : []

  const stats = [
    {
      label: 'Total enseignants',
      value: enseignants.length,
      unit: '',
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      border: 'border-indigo-100',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      ),
    },
    {
      label: 'Masse salariale',
      value: total.toLocaleString('fr-FR'),
      unit: 'Ar',
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      border: 'border-indigo-100',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'Salaire min',
      value: min.toLocaleString('fr-FR'),
      unit: 'Ar',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M2.25 6L9 12.75l4.286-4.286a11.948 11.948 0 014.306 6.43l.776 2.898m0 0l3.182-5.511m-3.182 5.51l-5.511-3.181" />
        </svg>
      ),
    },
    {
      label: 'Salaire max',
      value: max.toLocaleString('fr-FR'),
      unit: 'Ar',
      color: 'text-rose-600',
      bg: 'bg-rose-50',
      border: 'border-rose-100',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.281m5.94 2.28l-2.28 5.941" />
        </svg>
      ),
    },
  ]

  return (
    <div className="space-y-6">

      {/* ── Cartes KPI ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className={`bg-white rounded-2xl p-5 border ${s.border} shadow-sm`}>
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
              {s.icon}
            </div>
            <p className="text-xl font-bold text-gray-800">
              {s.value}
              {s.unit && <span className="text-xs font-medium text-gray-400 ml-1">{s.unit}</span>}
            </p>
            <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Graphiques ── */}
      {enseignants.length > 0 ? (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Graphiques</h3>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {/* Histogramme */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-gray-700">Histogramme des montants</span>
              </div>
              <Histogramme data={chartData} />
            </div>

            {/* Camembert */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-purple-50 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-gray-700">Répartition des montants</span>
              </div>
              <Camembert data={chartData} />
            </div>
          </div>

          {/* Tableau récapitulatif */}
          <div className="mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">
                Tableau des salaires — Σ = nbheures × taux
              </span>
              <Link href="/dashboard/liste" className="text-xs text-indigo-600 hover:underline font-medium">
                Modifier →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Enseignant</th>
                    <th className="text-right px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Heures</th>
                    <th className="text-right px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Taux / h</th>
                    <th className="text-right px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Salaire (Ar)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {enseignants.map((e, i) => {
                    const sal = e.nbheures * e.tauxhoraire
                    return (
                      <tr key={e.id} className="hover:bg-gray-50/60 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${ROW_COLORS[i % ROW_COLORS.length].tw}`} />
                            <span className="font-medium text-gray-800">{e.nom}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-right text-gray-500">{e.nbheures} h</td>
                        <td className="px-5 py-3 text-right text-gray-500">{e.tauxhoraire.toLocaleString('fr-FR')}</td>
                        <td className="px-5 py-3 text-right font-bold text-emerald-600">{sal.toLocaleString('fr-FR')}</td>
                      </tr>
                    )
                  })}
                </tbody>
                <tfoot>
                  <tr className="bg-gray-50 border-t-2 border-gray-200">
                    <td className="px-5 py-3 font-bold text-gray-700 text-sm" colSpan={3}>
                      Montant total (Σ)
                    </td>
                    <td className="px-5 py-3 text-right font-bold text-emerald-600">
                      {total.toLocaleString('fr-FR')}
                      <span className="text-xs font-medium text-emerald-400 ml-1">Ar</span>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
          <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg className="w-7 h-7 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
          </div>
          <p className="text-gray-500 font-medium mb-1">Aucun graphique à afficher</p>
          <p className="text-gray-400 text-sm mb-4">Ajoutez des enseignants pour voir les statistiques et graphiques.</p>
          <Link href="/dashboard/ajout"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">
            Ajouter un enseignant
          </Link>
        </div>
      )}

      {/* ── Actions rapides ── */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Actions rapides</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              href: '/dashboard/ajout',
              title: 'Ajouter',
              desc: 'Nouvel enseignant',
              color: 'bg-emerald-500',
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              ),
            },
            {
              href: '/dashboard/liste',
              title: 'Liste',
              desc: `${enseignants.length} enregistrement${enseignants.length !== 1 ? 's' : ''}`,
              color: 'bg-indigo-500',
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.25 6.75h12M8.25 12h12m-12 5.25h12" />
                </svg>
              ),
            },
          ].map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="flex items-center gap-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 p-4"
            >
              <div className={`w-10 h-10 ${a.color} rounded-xl flex items-center justify-center text-white shrink-0`}>
                {a.icon}
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">{a.title}</p>
                <p className="text-gray-400 text-xs">{a.desc}</p>
              </div>
              <svg className="w-4 h-4 text-gray-300 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
