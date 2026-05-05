export default function MessagesPage() {
  const slackUrl = process.env.NEXT_PUBLIC_SLACK_WORKSPACE_URL || '#'

  return (
    <div style={{ padding: '36px 40px', maxWidth: '700px' }}>
      <div style={{ marginBottom: '36px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,237,232,0.35)', marginBottom: '6px' }}>
          Communication
        </p>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '22px', fontWeight: 400, color: '#f0ede8' }}>
          Messages
        </h2>
      </div>

      <div style={{
        background: 'rgba(240,237,232,0.04)',
        border: '0.5px solid rgba(240,237,232,0.1)',
        borderRadius: '16px',
        padding: '32px',
        textAlign: 'center',
      }}>
        <div style={{
          width: '56px', height: '56px',
          background: '#4A154B',
          borderRadius: '14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
          fontSize: '26px',
        }}>💬</div>

        <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '18px', fontWeight: 400, marginBottom: '10px', color: '#f0ede8' }}>
          Chat on Slack
        </h3>
        <p style={{ fontSize: '14px', color: 'rgba(240,237,232,0.45)', maxWidth: '380px', margin: '0 auto 28px', lineHeight: '1.6' }}>
          All communication happens in our dedicated Slack workspace. Click below to open it — your personal channel is already waiting for you.
        </p>

        <a
          href={slackUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '13px 28px',
            background: '#4A154B',
            border: 'none',
            borderRadius: '10px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px',
            fontWeight: 500,
            color: '#fff',
            textDecoration: 'none',
            cursor: 'pointer',
          }}
        >
          Open Slack workspace ↗
        </a>

        <div style={{ marginTop: '36px', borderTop: '0.5px solid rgba(240,237,232,0.08)', paddingTop: '24px' }}>
          <p style={{ fontSize: '12px', color: 'rgba(240,237,232,0.3)', marginBottom: '16px' }}>Response times</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', maxWidth: '320px', margin: '0 auto' }}>
            {[
              { label: 'Urgent tasks', time: 'Within 2 hours' },
              { label: 'Standard tasks', time: 'Within 24 hours' },
              { label: 'Messages', time: 'Within 4 hours' },
              { label: 'Weekends', time: 'Monday morning' },
            ].map(item => (
              <div key={item.label} style={{
                background: 'rgba(240,237,232,0.04)',
                borderRadius: '8px',
                padding: '12px',
                textAlign: 'left',
              }}>
                <p style={{ fontSize: '11px', color: 'rgba(240,237,232,0.35)', marginBottom: '4px' }}>{item.label}</p>
                <p style={{ fontSize: '12px', color: '#f0ede8' }}>{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
