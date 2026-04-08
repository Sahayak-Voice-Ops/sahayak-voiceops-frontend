import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  UrgencyBadge,
  SentimentBadge,
  IntentBadge,
} from '@/components/shared/StatusBadge'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import type { CallSummary } from '@/types/api'

interface Props {
  summary: CallSummary | null
}

export function SummaryCard({ summary }: Props) {
  if (!summary) {
    return (
      <div className="text-center py-12 text-muted-foreground text-sm">
        No summary yet. Try re-running summarization.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Chips row */}
      <div className="flex flex-wrap gap-2 items-center">
        <IntentBadge intent={summary.intent} />
        <UrgencyBadge urgency={summary.urgency} />
        <SentimentBadge sentiment={summary.sentiment} />
        {summary.follow_up_required && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 bg-orange-50 border border-orange-200 rounded-full px-2.5 py-0.5">
            <AlertCircle className="h-3 w-3" />
            Follow-up required
          </span>
        )}
      </div>

      <Separator />

      {/* Summary text */}
      {summary.summary_text && (
        <Card className="bg-muted/40">
          <CardContent className="pt-4">
            <p className="text-sm leading-relaxed">{summary.summary_text}</p>
          </CardContent>
        </Card>
      )}

      {/* Action items */}
      {summary.action_items.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-2">Action Items</h3>
          <ul className="space-y-1.5">
            {summary.action_items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
