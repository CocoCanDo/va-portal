'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

const STATUSES = ['queued', 'in_progress', 'done', 'cancelled']

export default function AdminTaskList({ tasks }: { tasks: any[] }) {
  const supabase = createClient()
  const router = useRouter()

  async function updateStatus(taskId: string, status: string) {
    await supabase.from('tasks').update({ status }).eq('id', taskId)
    router.refresh()
  }

  if (tasks.length === 0) {
    return <p style={{ fontSize: '14px', color: 'rgba(240,237,232,0.3)' }}>No tasks yet.</p>
  }

  return (
    <div>
      {tasks.map(task => (
        <div key={task.id} style={{
          background: 'rgba(240,237,232,0.03)',
          border: '0.5px solid rgba(240,237,232,0.08)',
          borderRadius: '10px',
          padding: '16px',
          marginBottom: '10px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
            <div>
              <p style={{ fontSize: '14px', color: '#f0ede8', marginBottom: '3px' }}>{task.title}</p>
              <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.35)' }}>
                {task.profiles?.full_name || task.profiles?.email} · {task.category} · {task.priority}
              </p>
            </div>
            <select
              value={task.status}
              onChange={e => updateStatus(task.id, e.target.value)}
              style={{ padding: '5px 10px', fontSize: '12px', width: 'auto' }}
            >
              {STATUSES.map(s => (
                <option key={s} value={s}>{s.replace('_', ' ')}</option>
              ))}
            </select>
          </div>
          {task.description && (
            <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.4)', lineHeight: '1.5' }}>
              {task.description}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}
