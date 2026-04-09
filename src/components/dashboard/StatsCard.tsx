import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  iconColor?: string
  iconBg?: string
  accentColor?: string
  loading?: boolean
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = 'text-primary',
  iconBg = 'bg-primary/10',
  accentColor = 'bg-primary',
  loading = false,
}: StatsCardProps) {
  return (
    <Card className="overflow-hidden relative group hover:shadow-md transition-shadow duration-200">
      {/* Accent bar */}
      <div className={cn('absolute top-0 left-0 right-0 h-[2px]', accentColor)} />

      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between mb-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </p>
          <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', iconBg)}>
            <Icon className={cn('h-4 w-4', iconColor)} />
          </div>
        </div>

        {loading ? (
          <Skeleton className="h-9 w-20 mt-1" />
        ) : (
          <div className="text-3xl font-heading font-bold tracking-tight leading-none">
            {value}
          </div>
        )}

        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1.5">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  )
}
