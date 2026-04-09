'use client'

import Link from 'next/link'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import {
  CallStatusBadge,
  UrgencyBadge,
  SentimentBadge,
} from '@/components/shared/StatusBadge'
import { formatDate, formatDurationMs, formatPhone, languageLabel } from '@/lib/utils'
import type { CallListItem } from '@/types/api'
import { ArrowRight } from 'lucide-react'

interface Props {
  calls: CallListItem[]
  loading?: boolean
}

export function RecentCallsTable({ calls, loading = false }: Props) {
  if (loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-11 w-full rounded-md" />
        ))}
      </div>
    )
  }

  if (calls.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground text-sm">
        No calls yet. Upload audio or start a live call to get started.
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border/50 hover:bg-transparent">
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phone</TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Language</TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Urgency</TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Sentiment</TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Latency</TableHead>
          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Started</TableHead>
          <TableHead className="w-8" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {calls.map((call) => (
          <TableRow
            key={call.id}
            className="cursor-pointer border-border/40 hover:bg-muted/40 transition-colors"
          >
            <TableCell className="font-mono text-sm">
              {formatPhone(call.customer_phone)}
            </TableCell>
            <TableCell className="text-sm">{languageLabel(call.language_detected)}</TableCell>
            <TableCell>
              <CallStatusBadge status={call.call_status} />
            </TableCell>
            <TableCell>
              <UrgencyBadge urgency={call.urgency} />
            </TableCell>
            <TableCell>
              <SentimentBadge sentiment={call.sentiment} />
            </TableCell>
            <TableCell className="text-sm text-muted-foreground font-mono">
              {formatDurationMs(call.avg_latency_ms)}
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">
              {formatDate(call.started_at)}
            </TableCell>
            <TableCell>
              <Link
                href={`/calls/${call.id}`}
                className="flex items-center justify-center h-6 w-6 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
