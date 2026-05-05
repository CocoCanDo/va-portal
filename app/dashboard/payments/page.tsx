import { createServerSupabaseClient } from '@/lib/supabase-server'
import PayInvoiceButton from '@/components/PayInvoiceButton'

export default async function PaymentsPage() {
  const supabase = createServerSupabaseClient()
  const { data: { session } } = await supabase.auth.getSession()

  const { data: invoices } = await supabase
    .from('invoices')
    .select('*')
    .eq('client_id', session!.user.id)
    .order('created_at', { ascending: false })

  const unpaid = invoices?.filter(i => i.status === 'unpaid') || []
  const paid = invoices?.filter(i => i.status === 'paid') || []

  return (
    <div style={{ padding: '36px 40px', maxWidth: '700px' }}>
      <div style={{ marginBottom: '36px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.35)', marginBottom: '6px' }}>
          Billing
        </p>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '22px', fontWeight: 400, color: '#f0ede8' }}>
          Payments
        </h2>
      </div>

      {/* Unpaid invoices */}
      {unpaid.length > 0 ? (
        <div style={{ marginBottom: '40px' }}>
          <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.4)', marginBottom: '14px' }}>Outstanding</p>
          {unpaid.map(invoice => (
            <div key={invoice.id} style={{
              background: 'rgba(240,237,232,0.04)',
              border: '0.5px solid rgba(200,169,110,0.25)',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '12px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <p style={{ fontSize: '15px', fontWeight: 500, color: '#f0ede8', marginBottom: '4px' }}>
                    {invoice.title}
                  </p>
                  <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.4)' }}>
                    Due {new Date(invoice.due_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', color: '#c8a96e' }}>
                  ${(invoice.amount / 100).toFixed(2)}
                </p>
              </div>

              {/* Line items */}
              {invoice.line_items && (
                <div style={{ borderTop: '0.5px solid rgba(240,237,232,0.08)', paddingTop: '14px', marginBottom: '16px' }}>
                  {(invoice.line_items as any[]).map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'rgba(240,237,232,0.5)', padding: '4px 0' }}>
                      <span>{item.description}</span>
                      <span style={{ color: '#f0ede8' }}>${(item.amount / 100).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}

              <PayInvoiceButton invoiceId={invoice.id} amount={invoice.amount} stripePaymentLink={invoice.stripe_payment_link} />
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          background: 'rgba(74,222,128,0.05)',
          border: '0.5px solid rgba(74,222,128,0.2)',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center',
          marginBottom: '40px',
        }}>
          <p style={{ fontSize: '14px', color: '#4ade80' }}>✓ No outstanding invoices</p>
        </div>
      )}

      {/* Paid invoices */}
      {paid.length > 0 && (
        <div>
          <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.4)', marginBottom: '14px' }}>Payment history</p>
          {paid.map(invoice => (
            <div key={invoice.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 0',
              borderBottom: '0.5px solid rgba(240,237,232,0.06)',
            }}>
              <div>
                <p style={{ fontSize: '14px', color: '#f0ede8', marginBottom: '3px' }}>{invoice.title}</p>
                <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.35)' }}>
                  Paid {invoice.paid_at ? new Date(invoice.paid_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ fontSize: '15px', color: '#f0ede8' }}>${(invoice.amount / 100).toFixed(2)}</span>
                <span style={{
                  fontSize: '10px', padding: '3px 10px', borderRadius: '20px',
                  background: 'rgba(74,222,128,0.1)', color: '#4ade80',
                }}>Paid</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
