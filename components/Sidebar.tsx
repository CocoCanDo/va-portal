'use client'

import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'

export default function Sidebar({ user, profile }: { user: any, profile: any }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const initials = profile?.full_name
    ? profile.full_name.split(' ').map((n: string) => n[0]).join('').toUpperCase()
    : user.email?.[0]?.toUpperCase() || '?'

  const nav = [
    { href: '/dashboard', label: 'Tasks', icon: '✦' },
    { href: '/dashboard/messages', label: 'Messages', icon: '◈' },
    { href: '/dashboard/payments', label: 'Payments', icon: '◇' },
    ...(profile?.is_admin ? [{ href: '/dashboard/admin', label: 'Admin', icon: '⊞' }] : []),
  ]

  return (
    <aside style={{
      width: '220px',
      minHeight: '100vh',
      background: 'rgba(240,237,232,0.02)',
      borderRight: '0.5px solid rgba(240,237,232,0.08)',
      display: 'flex',
      flexDirection: 'column',
      padding: '28px 20px',
      flexShrink: 0,
    }}>
      {/* Brand */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{
          width: '36px', height: '36px',
          borderRadius: '9px',
          background: 'rgba(200,169,110,0.15)',
          border: '0.5px solid rgba(200,169,110,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '16px', marginBottom: '12px',
        }}>✦</div>
        <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '14px', color: '#f0ede8', lineHeight: '1.3' }}>
          {process.env.NEXT_PUBLIC_BUSINESS_NAME || 'VA Portal'}
        </p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1 }}>
        {nav.map(item => {
          const active = pathname === item.href
          return (
            <a
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '8px',
                marginBottom: '4px',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: active ? 500 : 400,
                color: active ? '#c8a96e' : 'rgba(240,237,232,0.5)',
                background: active ? 'rgba(200,169,110,0.08)' : 'transparent',
                transition: 'all 0.15s',
              }}
            >
              <span style={{ fontSize: '12px', opacity: active ? 1 : 0.6 }}>{item.icon}</span>
              {item.label}
            </a>
          )
        })}
      </nav>

      {/* User */}
      <div style={{ borderTop: '0.5px solid rgba(240,237,232,0.08)', paddingTop: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <div style={{
            width: '32px', height: '32px',
            borderRadius: '50%',
            background: '#c8a96e',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '12px', fontWeight: 500, color: '#0e0e0e',
            flexShrink: 0,
          }}>{initials}</div>
          <div style={{ overflow: 'hidden' }}>
            <p style={{ fontSize: '12px', color: '#f0ede8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {profile?.full_name || 'Client'}
            </p>
            <p style={{ fontSize: '11px', color: 'rgba(240,237,232,0.35)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.email}
            </p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: 'transparent',
            border: '0.5px solid rgba(240,237,232,0.1)',
            borderRadius: '7px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '12px',
            color: 'rgba(240,237,232,0.4)',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all 0.15s',
          }}
        >
          Sign out
        </button>
      </div>
    </aside>
  )
}
