'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0e0e0e',
      padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        {/* Logo / brand */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '48px', height: '48px',
            borderRadius: '12px',
            background: 'rgba(200,169,110,0.15)',
            border: '0.5px solid rgba(200,169,110,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            fontSize: '20px',
          }}>✦</div>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '22px',
            fontWeight: 400,
            color: '#f0ede8',
            marginBottom: '6px',
          }}>
            {process.env.NEXT_PUBLIC_BUSINESS_NAME || 'VA Client Portal'}
          </h1>
          <p style={{ fontSize: '14px', color: 'rgba(240,237,232,0.4)' }}>
            Sign in to your portal
          </p>
        </div>

        {/* Form card */}
        <div style={{
          background: 'rgba(240,237,232,0.04)',
          border: '0.5px solid rgba(240,237,232,0.1)',
          borderRadius: '16px',
          padding: '32px',
        }}>
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block', fontSize: '12px',
                color: 'rgba(240,237,232,0.5)',
                marginBottom: '8px', letterSpacing: '0.03em',
              }}>Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                style={{ width: '100%', padding: '11px 14px', fontSize: '14px' }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block', fontSize: '12px',
                color: 'rgba(240,237,232,0.5)',
                marginBottom: '8px', letterSpacing: '0.03em',
              }}>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ width: '100%', padding: '11px 14px', fontSize: '14px' }}
              />
            </div>

            {error && (
              <div style={{
                background: 'rgba(248,113,113,0.1)',
                border: '0.5px solid rgba(248,113,113,0.3)',
                borderRadius: '8px',
                padding: '10px 14px',
                fontSize: '13px',
                color: '#f87171',
                marginBottom: '16px',
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '13px',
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
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>

        <p style={{
          textAlign: 'center',
          fontSize: '12px',
          color: 'rgba(240,237,232,0.25)',
          marginTop: '24px',
        }}>
          Don't have access? Contact your VA to get set up.
        </p>
      </div>
    </div>
  )
}
