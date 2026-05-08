import { notFound } from 'next/navigation'
import Link from 'next/link'
import { findEnseignantById } from '@/app/lib/db'
import EditForm from './EditForm'

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const enseignant = findEnseignantById(id)

  if (!enseignant) notFound()

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/dashboard/liste" className="text-blue-600 hover:underline text-sm">
          ← Retour à la liste
        </Link>
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Modifier : <span className="text-blue-600">{enseignant.nom}</span>
      </h2>
      <EditForm enseignant={enseignant} />
    </div>
  )
}
