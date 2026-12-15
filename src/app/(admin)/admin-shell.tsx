"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AdminAuthProvider, useAdminAuth } from "@/hooks/use-admin-auth"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { useSessionTimeout } from "@/hooks/useSessionTimeout"
import { SessionTimeoutWarning } from "@/components/session-timeout-warning"
import { createClient } from "@/lib/supabase/client"

function AdminShellInner({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAdminAuth()
  const router = useRouter()
  const supabase = createClient()

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const closeSidebar = useCallback(() => setSidebarOpen(false), [])

  // Session timeout — auto-logout after 30 min of inactivity
  const handleSessionTimeout = useCallback(async () => {
    await supabase.auth.signOut()
    router.push("/login?reason=timeout")
  }, [supabase, router])

  const { showWarning, secondsRemaining, stayLoggedIn, logOutNow } =
    useSessionTimeout({
      onTimeout: handleSessionTimeout,
      enabled: !!user && !loading,
    })

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
    if (!loading && user && !profile?.is_super_admin) {
      router.push("/dashboard")
    }
  }, [user, profile, loading, router])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  if (!user || !profile?.is_super_admin) return null

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AdminSidebar open={sidebarOpen} onClose={closeSidebar} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminHeader onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
      </div>

      {/* Session timeout warning modal */}
      <SessionTimeoutWarning
        open={showWarning}
        secondsRemaining={secondsRemaining}
        onStayLoggedIn={stayLoggedIn}
        onLogOut={logOutNow}
      />
    </div>
  )
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminShellInner>{children}</AdminShellInner>
    </AdminAuthProvider>
  )
}
