import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import AdminTaskList from '@/components/AdminTaskList'
import CreateInvoiceForm from '@/components/CreateInvoiceForm'

export default async function AdminPage() {
  const supabase = createServerSupabaseClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) redirect('/login')

  // Check admin flag on profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', session.user.id)
    .single()

  if (!profile?.is_admin) redirect('/dashboard')

  // Fetch all tasks and clients
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*, profiles(full_name, email)')
    .order('created_at', { ascending: false })

  const { data: clients } = await supabase
    .from('profiles')
    .select('id, full_name, email')
    .eq('is_admin', false)

  return (
    <div style={{ padding: '36px 40px' }}>
      <div style={{ marginBottom: '36px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.35)', marginBottom: '6px' }}>
          Admin
        </p>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '22px', fontWeight: 400, color: '#f0ede8' }}>
          Manage portal
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px' }}>
        <div>
          <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.4)', marginBottom: '16px' }}>All client tasks</p>
          <AdminTaskList tasks={tasks || []} />
        </div>

        <div>
          <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.4)', marginBottom: '16px' }}>Create invoice</p>
          <CreateInvoiceForm clients={clients || []} />
        </div>
      </div>
    </div>
  )
}
