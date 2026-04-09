import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { CallStatus, Urgency, Sentiment, Intent } from '@/types/api'

export function CallStatusBadge({ status }: { status: CallStatus }) {
  return (
    <Badge
      className={cn(
        'font-medium text-xs',
        status === 'in_progress' &&
          'bg-blue-500/15 text-blue-600 border-blue-300/60 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/40',
        status === 'completed' &&
          'bg-emerald-500/15 text-emerald-700 border-emerald-300/60 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40',
        status === 'failed' &&
          'bg-red-500/15 text-red-600 border-red-300/60 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/40'
      )}
      variant="outline"
    >
      {status === 'in_progress' && (
        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-blue-400 animate-pulse inline-block" />
      )}
      {status.replace('_', ' ')}
    </Badge>
  )
}

export function UrgencyBadge({ urgency }: { urgency: Urgency | null }) {
  if (!urgency) return <span className="text-muted-foreground text-sm">—</span>
  return (
    <Badge
      className={cn(
        'font-medium text-xs',
        urgency === 'low' &&
          'bg-emerald-500/15 text-emerald-700 border-emerald-300/60 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40',
        urgency === 'medium' &&
          'bg-yellow-500/15 text-yellow-700 border-yellow-300/60 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/40',
        urgency === 'high' &&
          'bg-orange-500/15 text-orange-700 border-orange-300/60 dark:bg-orange-500/20 dark:text-orange-300 dark:border-orange-500/40',
        urgency === 'critical' &&
          'bg-red-500/20 text-red-600 border-red-400/60 dark:bg-red-500/25 dark:text-red-300 dark:border-red-500/50 animate-pulse'
      )}
      variant="outline"
    >
      {urgency}
    </Badge>
  )
}

export function SentimentBadge({ sentiment }: { sentiment: Sentiment | null }) {
  if (!sentiment) return <span className="text-muted-foreground text-sm">—</span>
  const icons: Record<Sentiment, string> = {
    positive: '😊',
    neutral: '😐',
    negative: '😞',
    frustrated: '😤',
  }
  return (
    <Badge
      className={cn(
        'font-medium gap-1 text-xs',
        sentiment === 'positive' &&
          'bg-emerald-500/15 text-emerald-700 border-emerald-300/60 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40',
        sentiment === 'neutral' &&
          'bg-slate-500/15 text-slate-600 border-slate-300/60 dark:bg-slate-500/20 dark:text-slate-300 dark:border-slate-500/40',
        sentiment === 'negative' &&
          'bg-orange-500/15 text-orange-700 border-orange-300/60 dark:bg-orange-500/20 dark:text-orange-300 dark:border-orange-500/40',
        sentiment === 'frustrated' &&
          'bg-red-500/15 text-red-600 border-red-300/60 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/40'
      )}
      variant="outline"
    >
      {icons[sentiment]} {sentiment}
    </Badge>
  )
}

export function IntentBadge({ intent }: { intent: Intent | null }) {
  if (!intent) return <span className="text-muted-foreground text-sm">—</span>
  const labels: Record<Intent, string> = {
    policy_status: 'Policy Status',
    claim_issue: 'Claim Issue',
    premium_discrepancy: 'Premium',
    emi_reminder: 'EMI Reminder',
    onboarding: 'Onboarding',
    other: 'Other',
  }
  return (
    <Badge
      variant="secondary"
      className="font-medium text-xs"
    >
      {labels[intent]}
    </Badge>
  )
}
