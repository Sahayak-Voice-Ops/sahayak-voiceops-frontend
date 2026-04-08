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
          <Skeleton key={i} className="h-12 w-full rounded-md" />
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
        <TableRow>
          <TableHead>Phone</TableHead>
          <TableHead>Language</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Urgency</TableHead>
          <TableHead>Sentiment</TableHead>
          <TableHead>Latency</TableHead>
          <TableHead>Started</TableHead>
          <TableHead className="w-8" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {calls.map((call) => (
          <TableRow key={call.id} className="cursor-pointer hover:bg-muted/50">
            <TableCell className="font-mono text-sm">
              {formatPhone(call.customer_phone)}
            </TableCell>
            <TableCell>{languageLabel(call.language_detected)}</TableCell>
            <TableCell>
              <CallStatusBadge status={call.call_status} />
            </TableCell>
            <TableCell>
              <UrgencyBadge urgency={call.urgency} />
            </TableCell>
            <TableCell>
              <SentimentBadge sentiment={call.sentiment} />
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">
              {formatDurationMs(call.avg_latency_ms)}
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">
              {formatDate(call.started_at)}
            </TableCell>
            <TableCell>
              <Link
                href={`/calls/${call.id}`}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
