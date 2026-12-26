import { cn } from '@loykin/designkit'
import { StatChart } from '@loykin/chartkit'
import type { Threshold } from '@loykin/chartkit'
import type { PanelViewerProps, PanelPluginDef } from '@loykin/dashboardkit'
import { useColorToken } from '~/hooks/useColorToken'
import { AutoHeight } from './AutoHeight'

export interface StatPanelOptions extends Record<string, unknown> {
  unit?: string
  /** `color` is a theme token name, e.g. `warning`. */
  threshold?: { value: number; color: string }
  /** Which direction is good. Without it the change is shown without a judgement. */
  better?: 'up' | 'down'
  dataByEnv: Record<string, { value: number; change?: number; changeLabel?: string }>
}

function changeTone(change: number, better: StatPanelOptions['better']) {
  if (!better || change === 0) return 'text-foreground'
  return change > 0 === (better === 'up') ? 'text-success' : 'text-destructive'
}

function StatViewer({ options, variables }: PanelViewerProps<StatPanelOptions, unknown>) {
  const colorToken = useColorToken()
  const env = (variables.env as string) ?? 'production'
  const d = options.dataByEnv?.[env] ?? options.dataByEnv?.['production'] ?? { value: 0 }

  // A normal value is plain text; only a value past its threshold takes a status color.
  // Without a base threshold, resolveThresholdColor would show the warning color even below threshold.
  const thresholds: Threshold[] = [
    { value: 0, color: colorToken('foreground') },
    ...(options.threshold
      ? [{ value: options.threshold.value, color: colorToken(options.threshold.color) }]
      : []),
  ]

  // StatChart's own trend has fixed colors and always paints a fall red, so it is drawn here.
  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1">
        <AutoHeight defaultHeight={96}>
          {(height) => (
            <StatChart
              value={d.value}
              unit={options.unit}
              thresholds={thresholds}
              height={height}
            />
          )}
        </AutoHeight>
      </div>
      {/* The line stays when there is no change, so every number has the same size and position. */}
      <p className="h-4 shrink-0 text-center text-xs text-muted-foreground">
        {d.change != null && (
          <>
            <span className={cn('font-medium', changeTone(d.change, options.better))}>
              {d.change > 0 ? '↑' : '↓'} {Math.abs(d.change)}%
            </span>{' '}
            {d.changeLabel}
          </>
        )}
      </p>
    </div>
  )
}

export const statPlugin: PanelPluginDef<StatPanelOptions, unknown> = {
  id: 'stat',
  name: 'Stat',
  optionsSchema: {},
  viewer: StatViewer,
}
