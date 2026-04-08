'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Phone, Clock, AlertCircle, Activity, Radio, Upload } from 'lucide-react'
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Multilingual voice support copilot overview
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/live" className={buttonVariants()}>
            <Radio className="h-4 w-4 mr-2" />
            Start Live Call
          </Link>
          <Link href="/upload" className={buttonVariants({ variant: 'outline' })}>
            <Upload className="h-4 w-4 mr-2" />
            Upload Audio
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
          loading={loading}
        />
        <StatsCard
          title="In Progress"
          value={loading ? '—' : inProgress}
          subtitle="active calls"
          icon={Activity}
          iconColor="text-blue-500"
          loading={loading}
        />
        <StatsCard
          title="Avg STT Latency"
          value={loading ? '—' : avgLatency != null ? `${avgLatency}ms` : '—'}
          subtitle="Sarvam STT round-trip"
          icon={Clock}
          iconColor="text-yellow-500"
          loading={loading}
        />
        <StatsCard
          title="Completed"
          value={loading ? '—' : completed}
          subtitle="calls finished"
          icon={AlertCircle}
          iconColor="text-green-500"
          loading={loading}
        />
      </div>

      {/* Recent Calls */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Recent Calls</CardTitle>
          <Link href="/calls" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
            View all →
          </Link>
        </CardHeader>
        <CardContent>
          <RecentCallsTable calls={calls} loading={loading} />
        </CardContent>
      </Card>
    </div>
  )
}
