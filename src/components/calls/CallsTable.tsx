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
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  CallStatusBadge,
  UrgencyBadge,
  SentimentBadge,
  IntentBadge,
} from '@/components/shared/StatusBadge'
import { formatDate, formatDurationMs, formatPhone, languageLabel } from '@/lib/utils'
import type { CallListItem, CallStatus } from '@/types/api'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const STATUS_OPTIONS: { value: CallStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'failed', label: 'Failed' },
]

interface Props {
  calls: CallListItem[]
  loading: boolean
  status: string
  offset: number
  pageSize: number
  onStatusChange: (s: string) => void
  onNext: () => void
  onPrev: () => void
}

export function CallsTable({
  calls,
  loading,
  status,
  offset,
  pageSize,
  onStatusChange,
  onNext,
  onPrev,
}: Props) {
  return (
    <div className="space-y-4">
      {/* Filter bar */}
      <div className="flex items-center gap-2">
        {STATUS_OPTIONS.map((opt) => (
          <Button
            key={opt.value}
            size="sm"
            variant={status === opt.value ? 'default' : 'outline'}
            onClick={() => onStatusChange(opt.value)}
          >
            {opt.label}
          </Button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: pageSize }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-md" />
          ))}
        </div>
      ) : calls.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground text-sm">
          No calls found for the selected filter.
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Phone</TableHead>
              <TableHead>Language</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Intent</TableHead>
              <TableHead>Urgency</TableHead>
              <TableHead>Sentiment</TableHead>
              <TableHead>Latency</TableHead>
              <TableHead>Started</TableHead>
              <TableHead className="w-8" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {calls.map((call) => (
              <TableRow key={call.id} className="hover:bg-muted/50">
                <TableCell className="font-mono text-sm">
                  {formatPhone(call.customer_phone)}
                </TableCell>
                <TableCell>{languageLabel(call.language_detected)}</TableCell>
                <TableCell>
                  <CallStatusBadge status={call.call_status} />
                </TableCell>
                <TableCell>
                  <IntentBadge intent={call.intent} />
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
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {offset + 1}–{offset + calls.length} results
        </span>
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={onPrev}
            disabled={offset === 0}
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onNext}
            disabled={calls.length < pageSize}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
