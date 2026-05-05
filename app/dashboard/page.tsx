import { createServerSupabaseClient } from '@/lib/supabase-server'
import TaskSubmitForm from '@/components/TaskSubmitForm'
import TaskList from '@/components/TaskList'

export default async function DashboardPage() {
  const supabase = createServerSupabaseClient()
  const { data: { session } } = await supabase.auth.getSession()

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('client_id', session!.user.id)
    .order('created_at', { ascending: false })

  return (
    <div style={{ padding: '36px 40px', maxWidth: '800px' }}>
      <div style={{ marginBottom: '36px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.35)', marginBottom: '6px' }}>
          New request
        </p>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '22px', fontWeight: 400, color: '#f0ede8' }}>
          Submit a task
        </h2>
      </div>

      <TaskSubmitForm clientId={session!.user.id} />

      <div style={{ marginTop: '48px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.35)', marginBottom: '20px' }}>
          Your tasks
        </p>
        <TaskList tasks={tasks || []} />
      </div>
    </div>
  )
}
