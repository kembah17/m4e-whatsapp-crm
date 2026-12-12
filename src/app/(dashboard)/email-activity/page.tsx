"use client"

import { Mail } from 'lucide-react'
import EmailActivityList from '@/components/email/email-activity-list'

export default function EmailActivityPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Mail className="h-6 w-6" /> Email Activity
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track all outbound emails — automations, campaigns, notifications, and more.
        </p>
      </div>

      <EmailActivityList showStats={true} />
    </div>
  )
}
