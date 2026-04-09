'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Phone, Clock, CheckCircle2, Activity, Radio, Upload } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatsCard } from '@/components/dashboard/StatsCard'
import { RecentCallsTable } from '@/components/dashboard/RecentCallsTable'
import { api } from '@/lib/api'
import type { CallListItem } from '@/types/api'
import { toast } from 'sonner'

export default function DashboardPage() {
  const [calls, setCalls] = useState<CallListItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .getCalls({ limit: 10 })
      .then(setCalls)
      .catch(() => toast.error('Could not load calls — is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const totalCalls = calls.length
  const inProgress = calls.filter((c) => c.call_status === 'in_progress').length
  const completed = calls.filter((c) => c.call_status === 'completed').length
  const avgLatency =
    calls.length > 0
      ? Math.round(
          calls
            .filter((c) => c.avg_latency_ms != null)
            .reduce((s, c) => s + (c.avg_latency_ms ?? 0), 0) /
            Math.max(1, calls.filter((c) => c.avg_latency_ms != null).length)
        )
      : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-2">
        <div>
          <p className="text-xs font-medium text-primary uppercase tracking-widest mb-1">
            Overview
          </p>
          <h1 className="text-2xl font-heading font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Multilingual voice support copilot
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Link
            href="/live"
            className={buttonVariants({ size: 'sm' })}
          >
            <Radio className="h-3.5 w-3.5 mr-1.5" />
            Live Call
          </Link>
          <Link
            href="/upload"
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            <Upload className="h-3.5 w-3.5 mr-1.5" />
            Upload
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Calls"
          value={loading ? '—' : totalCalls}
          subtitle="last 10 loaded"
          icon={Phone}
          iconColor="text-primary"
          iconBg="bg-primary/10"
          accentColor="bg-primary"
          loading={loading}
        />
        <StatsCard
          title="In Progress"
          value={loading ? '—' : inProgress}
          subtitle="active right now"
          icon={Activity}
          iconColor="text-blue-500 dark:text-blue-400"
          iconBg="bg-blue-500/10"
          accentColor="bg-blue-500"
          loading={loading}
        />
        <StatsCard
          title="Avg STT Latency"
          value={loading ? '—' : avgLatency != null ? `${avgLatency}ms` : '—'}
          subtitle="Sarvam STT round-trip"
          icon={Clock}
          iconColor="text-amber-500 dark:text-amber-400"
          iconBg="bg-amber-500/10"
          accentColor="bg-amber-500"
          loading={loading}
        />
        <StatsCard
          title="Completed"
          value={loading ? '—' : completed}
          subtitle="calls finished"
          icon={CheckCircle2}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-500/10"
          accentColor="bg-emerald-500"
          loading={loading}
        />
      </div>

      {/* Recent Calls */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3 pt-4">
          <div>
            <CardTitle className="text-sm font-heading font-semibold">Recent Calls</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">Latest activity</p>
          </div>
          <Link
            href="/calls"
            className={buttonVariants({ variant: 'ghost', size: 'sm' })}
          >
            View all →
          </Link>
        </CardHeader>
        <CardContent className="pt-0">
          <RecentCallsTable calls={calls} loading={loading} />
        </CardContent>
      </Card>
    </div>
  )
}
