const STATUS_CONFIG: Record<string, { color: string; bg: string; label: string }> = {
  queued:      { color: 'rgba(240,237,232,0.45)', bg: 'rgba(240,237,232,0.07)', label: 'Queued' },
  in_progress: { color: '#c8a96e', bg: 'rgba(200,169,110,0.12)', label: 'In progress' },
  done:        { color: '#4ade80', bg: 'rgba(74,222,128,0.1)', label: 'Done' },
  cancelled:   { color: '#f87171', bg: 'rgba(248,113,113,0.1)', label: 'Cancelled' },
}

const PRIORITY_DOTS: Record<string, string> = {
  low: '#4ade80',
  medium: '#c8a96e',
  high: '#f87171',
}

export default function TaskList({ tasks }: { tasks: any[] }) {
  if (tasks.length === 0) {
    return (
      <div style={{ padding: '32px', textAlign: 'center', background: 'rgba(240,237,232,0.02)', borderRadius: '12px', border: '0.5px solid rgba(240,237,232,0.06)' }}>
        <p style={{ fontSize: '14px', color: 'rgba(240,237,232,0.3)' }}>No tasks yet — submit your first one above.</p>
      </div>
    )
  }

  return (
    <div>
      {tasks.map(task => {
        const status = STATUS_CONFIG[task.status] || STATUS_CONFIG.queued
        return (
          <div key={task.id} style={{
            display: 'flex', alignItems: 'flex-start', gap: '12px',
            padding: '14px 0',
            borderBottom: '0.5px solid rgba(240,237,232,0.06)',
          }}>
            <div style={{
              width: '8px', height: '8px',
              borderRadius: '50%',
              background: PRIORITY_DOTS[task.priority] || '#888',
              marginTop: '5px', flexShrink: 0,
            }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '14px', color: '#f0ede8', marginBottom: '3px' }}>{task.title}</p>
              <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.35)' }}>
                {task.category} · {new Date(task.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
              {task.description && (
                <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.4)', marginTop: '4px', lineHeight: '1.5' }}>
                  {task.description.length > 100 ? task.description.slice(0, 100) + '…' : task.description}
                </p>
              )}
            </div>
            <span style={{
              fontSize: '11px', padding: '3px 10px', borderRadius: '20px',
              background: status.bg, color: status.color, flexShrink: 0,
            }}>
              {status.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
