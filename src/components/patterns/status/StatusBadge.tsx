import * as React from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

export interface StatusBadgeProps extends Omit<React.ComponentProps<typeof Badge>, 'variant'> {
  /** What the state means to the user, not the colour it should have. */
  tone?: StatusTone
}

const TONE_CLASS: Record<StatusTone, string> = {
  success: 'bg-success-muted text-success',
  warning: 'bg-warning-muted text-warning',
  danger: 'bg-destructive-muted text-destructive',
  info: 'bg-info-muted text-info',
  neutral: '',
}

/**
 * A state label: tinted fill with text in the same hue. Always give it a text label, so the
 * state never depends on colour alone. Use `Badge` for anything that is not a state.
 */
export function StatusBadge({ tone = 'neutral', className, ...props }: StatusBadgeProps) {
  return <Badge variant="secondary" className={cn(TONE_CLASS[tone], className)} {...props} />
}
