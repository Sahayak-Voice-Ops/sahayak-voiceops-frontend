import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { CallStatus, Urgency, Sentiment, Intent } from '@/types/api'

export function CallStatusBadge({ status }: { status: CallStatus }) {
  return (
    <Badge
      className={cn(
        'font-medium',
        status === 'in_progress' && 'bg-blue-500/15 text-blue-600 border-blue-300',
        status === 'completed' && 'bg-green-500/15 text-green-700 border-green-300',
        status === 'failed' && 'bg-red-500/15 text-red-600 border-red-300'
      )}
      variant="outline"
    >
      {status === 'in_progress' && (
        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse inline-block" />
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
        'font-medium',
        urgency === 'low' && 'bg-green-500/15 text-green-700 border-green-300',
        urgency === 'medium' && 'bg-yellow-500/15 text-yellow-700 border-yellow-300',
        urgency === 'high' && 'bg-orange-500/15 text-orange-700 border-orange-300',
        urgency === 'critical' && 'bg-red-500/20 text-red-600 border-red-400 animate-pulse'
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
        'font-medium gap-1',
        sentiment === 'positive' && 'bg-green-500/15 text-green-700 border-green-300',
        sentiment === 'neutral' && 'bg-slate-500/15 text-slate-600 border-slate-300',
        sentiment === 'negative' && 'bg-orange-500/15 text-orange-700 border-orange-300',
        sentiment === 'frustrated' && 'bg-red-500/15 text-red-600 border-red-300'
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
    <Badge variant="secondary" className="font-medium">
      {labels[intent]}
    </Badge>
  )
}
