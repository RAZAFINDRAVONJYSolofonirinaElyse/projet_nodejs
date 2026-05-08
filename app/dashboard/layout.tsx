import { redirect } from 'next/navigation'
import { getSession } from '@/app/lib/session'
import DashboardShell from './DashboardShell'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (!session) redirect('/login')

  return <DashboardShell username={session.username}>{children}</DashboardShell>
}
