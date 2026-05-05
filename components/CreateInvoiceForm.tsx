'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function CreateInvoiceForm({ clients }: { clients: any[] }) {
  const supabase = createClient()
  const router = useRouter()

  const [clientId, setClientId] = useState(clients[0]?.id || '')
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [stripeLink, setStripeLink] = useState('')
  const [lineItems, setLineItems] = useState([{ description: '', amount: '' }])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  function addLineItem() {
    setLineItems([...lineItems, { description: '', amount: '' }])
  }

  function updateLineItem(i: number, field: string, value: string) {
    const updated = [...lineItems]
    updated[i] = { ...updated[i], [field]: value }
    setLineItems(updated)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const parsedItems = lineItems
      .filter(i => i.description && i.amount)
      .map(i => ({ description: i.description, amount: Math.round(parseFloat(i.amount) * 100) }))

    const total = parsedItems.reduce((sum, i) => sum + i.amount, 0)

    await supabase.from('invoices').insert({
      client_id: clientId,
      title,
      amount: total,
      due_date: dueDate,
      stripe_payment_link: stripeLink || null,
      line_items: parsedItems,
      status: 'unpaid',
    })

    setTitle('')
    setDueDate('')
    setStripeLink('')
    setLineItems([{ description: '', amount: '' }])
    setLoading(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
    router.refresh()
  }

  const labelStyle = { display: 'block' as const, fontSize: '12px', color: 'rgba(240,237,232,0.5)', marginBottom: '7px', letterSpacing: '0.03em' }
  const inputStyle = { width: '100%', padding: '9px 12px', fontSize: '13px' }

  return (
    <div style={{ background: 'rgba(240,237,232,0.04)', border: '0.5px solid rgba(240,237,232,0.1)', borderRadius: '12px', padding: '24px' }}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '14px' }}>
          <label style={labelStyle}>Client</label>
          <select value={clientId} onChange={e => setClientId(e.target.value)} style={inputStyle}>
            {clients.map(c => <option key={c.id} value={c.id}>{c.full_name || c.email}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label style={labelStyle}>Invoice title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="May 2026 retainer" required style={inputStyle} />
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label style={labelStyle}>Due date</label>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required style={inputStyle} />
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label style={labelStyle}>Stripe payment link</label>
          <input type="url" value={stripeLink} onChange={e => setStripeLink(e.target.value)} placeholder="https://buy.stripe.com/..." style={inputStyle} />
          <p style={{ fontSize: '11px', color: 'rgba(240,237,232,0.3)', marginTop: '5px' }}>Create this in your Stripe dashboard → Payment Links</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={labelStyle}>Line items</label>
          {lineItems.map((item, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 90px', gap: '8px', marginBottom: '8px' }}>
              <input type="text" value={item.description} onChange={e => updateLineItem(i, 'description', e.target.value)} placeholder="Description" style={{ ...inputStyle, width: '100%' }} />
              <input type="number" value={item.amount} onChange={e => updateLineItem(i, 'amount', e.target.value)} placeholder="$0.00" step="0.01" min="0" style={{ ...inputStyle, width: '100%' }} />
            </div>
          ))}
          <button type="button" onClick={addLineItem} style={{ fontSize: '12px', color: '#c8a96e', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
            + Add line item
          </button>
        </div>

        {success && (
          <div style={{ background: 'rgba(74,222,128,0.1)', border: '0.5px solid rgba(74,222,128,0.3)', borderRadius: '8px', padding: '10px 14px', fontSize: '13px', color: '#4ade80', marginBottom: '14px' }}>
            ✓ Invoice created and sent to client.
          </div>
        )}

        <button type="submit" disabled={loading} style={{
          width: '100%', padding: '11px',
          background: '#c8a96e', border: 'none', borderRadius: '8px',
          fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 500,
          color: '#0e0e0e', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1,
        }}>
          {loading ? 'Creating…' : 'Create invoice'}
        </button>
      </form>
    </div>
  )
}
