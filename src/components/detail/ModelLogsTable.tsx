'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { formatDurationMs, formatDate } from '@/lib/utils'
import type { ModelLog } from '@/types/api'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

interface Props {
  logs: ModelLog[]
}

export function ModelLogsTable({ logs }: Props) {
  if (logs.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground text-sm">
        No model logs for this call.
      </div>
    )
  }

  const chartData = logs
    .filter((l) => l.latency_ms != null)
    .map((l, i) => ({
      name: `${l.task_name ?? 'task'} #${i + 1}`,
      latency: l.latency_ms!,
      fallback: l.fallback_triggered,
    }))

  return (
    <div className="space-y-6">
      {/* Latency chart */}
      {chartData.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-3">LLM Latency (ms)</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData} barSize={32}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} unit="ms" />
              <Tooltip
                formatter={(val) => [`${val}ms`, 'Latency']}
                contentStyle={{ fontSize: 12 }}
              />
              <Bar dataKey="latency" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.fallback ? '#f97316' : 'hsl(var(--primary))'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-1">
            Orange bars = fallback model used
          </p>
        </div>
      )}

      {/* Table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Model</TableHead>
            <TableHead>Prompt v</TableHead>
            <TableHead>Latency</TableHead>
            <TableHead>Tokens</TableHead>
            <TableHead>Error</TableHead>
            <TableHead>Fallback</TableHead>
            <TableHead>At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.map((log, i) => (
            <TableRow key={i}>
              <TableCell className="font-medium text-sm">
                {log.task_name ?? '—'}
              </TableCell>
              <TableCell className="text-xs text-muted-foreground max-w-48 truncate">
                {log.model_name ?? '—'}
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="text-xs">
                  {log.prompt_version ?? '—'}
                </Badge>
              </TableCell>
              <TableCell>{formatDurationMs(log.latency_ms)}</TableCell>
              <TableCell className="text-sm">
                {log.token_usage
                  ? `${log.token_usage.total} (${log.token_usage.prompt}+${log.token_usage.completion})`
                  : '—'}
              </TableCell>
              <TableCell>
                {log.error_code ? (
                  <Badge variant="destructive" className="text-xs">
                    {log.error_code}
                  </Badge>
                ) : (
                  <span className="text-muted-foreground text-sm">—</span>
                )}
              </TableCell>
              <TableCell>
                {log.fallback_triggered ? (
                  <Badge className="bg-orange-500/15 text-orange-700 border-orange-300 text-xs" variant="outline">
                    yes
                  </Badge>
                ) : (
                  <span className="text-muted-foreground text-sm">no</span>
                )}
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">
                {formatDate(log.created_at)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
