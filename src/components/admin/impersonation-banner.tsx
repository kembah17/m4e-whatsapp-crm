"use client"

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { AlertTriangle, LogOut, Shield, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ImpersonationState {
  adminEmail: string
  targetEmail: string
  targetAccountId: string
  expiresAt: number
  issuedAt: number
}

const COOKIE_NAME = 'm4e_impersonation'

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'))
  return match ? decodeURIComponent(match[2]) : null
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict`
}

function parseImpersonationToken(token: string): ImpersonationState | null {
  try {
    const decoded = JSON.parse(atob(token.replace(/-/g, '+').replace(/_/g, '/')))
    const payload = JSON.parse(decoded.payload)
    if (!payload.adminEmail || !payload.targetEmail || !payload.expiresAt) {
      return null
    }
    if (Date.now() > payload.expiresAt) {
      return null
    }
    return {
      adminEmail: payload.adminEmail,
      targetEmail: payload.targetEmail,
      targetAccountId: payload.targetAccountId,
      expiresAt: payload.expiresAt,
      issuedAt: payload.issuedAt,
    }
  } catch {
    return null
  }
}

export function ImpersonationBanner() {
  const router = useRouter()
  const [state, setState] = useState<ImpersonationState | null>(null)
  const [rawToken, setRawToken] = useState<string | null>(null)
  const [timeLeft, setTimeLeft] = useState('')
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const token = getCookie(COOKIE_NAME)
    if (token) {
      const parsed = parseImpersonationToken(token)
      if (parsed) {
        setState(parsed)
        setRawToken(token)
      } else {
        deleteCookie(COOKIE_NAME)
      }
    }
  }, [])

  // Countdown timer
  useEffect(() => {
    if (!state) return
    const updateTimer = () => {
      const remaining = state.expiresAt - Date.now()
      if (remaining <= 0) {
        handleExit()
        return
      }
      const minutes = Math.floor(remaining / 60000)
      const seconds = Math.floor((remaining % 60000) / 1000)
      setTimeLeft(`${minutes}m ${seconds}s`)
    }
    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const handleExit = useCallback(async () => {
    setExiting(true)
    try {
      // Call server-side endpoint for validated exit + audit logging
      if (rawToken) {
        await fetch('/api/admin/return-to-admin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ impersonationToken: rawToken }),
        })
      }
      // Also sign out client-side as a safety net
      const supabase = createClient()
      await supabase.auth.signOut()
    } catch (err) {
      console.error('Error during impersonation exit:', err)
    } finally {
      // Always clean up, even if API call fails
      deleteCookie(COOKIE_NAME)
      router.push('/login?returned=admin')
    }
  }, [rawToken, router])

  if (!state) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-center gap-3 border-b border-amber-500/40 bg-amber-950/95 px-4 py-2 backdrop-blur-sm shadow-lg">
      <Shield className="h-4 w-4 text-amber-400 shrink-0" />
      <span className="text-sm font-medium text-amber-200">
        <span className="text-amber-400">Admin Impersonation</span>
        {' — '}
        Viewing as <strong className="text-white">{state.targetEmail}</strong>
      </span>
      <span className="hidden sm:inline text-amber-500/50">|</span>
      <span className="hidden sm:flex items-center gap-1 text-xs text-amber-400/70">
        <Clock className="h-3 w-3" />
        {timeLeft} remaining
      </span>
      <span className="text-amber-500/50">|</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleExit}
        disabled={exiting}
        className="h-7 gap-1.5 text-amber-400 hover:bg-amber-500/20 hover:text-amber-300 font-medium"
      >
        <LogOut className="h-3.5 w-3.5" />
        {exiting ? 'Exiting...' : 'Exit to Admin'}
      </Button>
      <AlertTriangle className="h-3 w-3 text-amber-600 shrink-0 animate-pulse" />
    </div>
  )
}
