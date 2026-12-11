"use client"

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { AlertTriangle, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ImpersonationBannerProps {
  clientName: string
}

export function ImpersonationBanner({ clientName }: ImpersonationBannerProps) {
  const router = useRouter()

  const handleExit = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/clients')
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-3 border-b border-amber-500/30 bg-amber-500/20 px-4 py-2 backdrop-blur-sm">
      <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
      <span className="text-sm font-medium text-amber-400">
        Viewing as <strong>{clientName}</strong>
      </span>
      <span className="text-amber-500/50">—</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleExit}
        className="h-7 gap-1.5 text-amber-400 hover:bg-amber-500/20 hover:text-amber-300"
      >
        <LogOut className="h-3.5 w-3.5" />
        Exit
      </Button>
    </div>
  )
}
