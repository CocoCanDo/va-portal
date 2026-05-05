'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

const CATEGORIES = ['Research', 'Scheduling & Calendar', 'Email & Comms', 'Admin & Filing', 'Travel', 'Other']
const PRIORITIES = ['low', 'medium', 'high'] as const

export default function TaskSubmitForm({ clientId }: { clientId: string }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [priority, setPriority] = useState<typeof PRIORITIES[number]>('medium')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.from('tasks').insert({
      client_id: clientId,
      title,
      description,
      category,
      priority,
      status: 'queued',
    })

    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
      setTitle('')
      setDescription('')
      setCategory(CATEGORIES[0])
      setPriority('medium')
      setTimeout(() => setSuccess(false), 3000)
      router.refresh()
    }
    setLoading(false)
  }

  const priorityColors: Record<string, string> = {
    low: '#4ade80',
    medium: '#c8a96e',
    high: '#f87171',
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '12px', color: 'rgba(240,237,232,0.5)', marginBottom: '7px', letterSpacing: '0.03em' }}>
          Task title
        </label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. Book restaurant for Friday dinner"
          required
          style={{ width: '100%', padding: '10px 14px', fontSize: '14px' }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '12px', color: 'rgba(240,237,232,0.5)', marginBottom: '7px', letterSpacing: '0.03em' }}>
          Description
        </label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Include any links, context, or deadlines…"
          style={{ width: '100%', padding: '10px 14px', fontSize: '14px', minHeight: '90px', resize: 'vertical' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', color: 'rgba(240,237,232,0.5)', marginBottom: '7px', letterSpacing: '0.03em' }}>
            Category
          </label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            style={{ width: '100%', padding: '10px 14px', fontSize: '14px' }}
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', color: 'rgba(240,237,232,0.5)', marginBottom: '7px', letterSpacing: '0.03em' }}>
            Priority
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
            {PRIORITIES.map(p => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                style={{
                  padding: '9px 0',
                  borderRadius: '7px',
                  border: `0.5px solid ${priority === p ? priorityColors[p] : 'rgba(240,237,232,0.14)'}`,
                  background: priority === p ? `${priorityColors[p]}12` : 'transparent',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '12px',
                  color: priority === p ? priorityColors[p] : 'rgba(240,237,232,0.45)',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'all 0.15s',
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div style={{ background: 'rgba(248,113,113,0.1)', border: '0.5px solid rgba(248,113,113,0.3)', borderRadius: '8px', padding: '10px 14px', fontSize: '13px', color: '#f87171', marginBottom: '16px' }}>
          {error}
        </div>
      )}
      {success && (
        <div style={{ background: 'rgba(74,222,128,0.1)', border: '0.5px solid rgba(74,222,128,0.3)', borderRadius: '8px', padding: '10px 14px', fontSize: '13px', color: '#4ade80', marginBottom: '16px' }}>
          ✓ Task submitted! I'll get started on this shortly.
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        style={{
          padding: '12px 28px',
          background: '#c8a96e',
          border: 'none',
          borderRadius: '9px',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '14px',
          fontWeight: 500,
          color: '#0e0e0e',
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.7 : 1,
          transition: 'opacity 0.15s',
        }}
      >
        {loading ? 'Submitting…' : 'Submit task'}
      </button>
    </form>
  )
}
