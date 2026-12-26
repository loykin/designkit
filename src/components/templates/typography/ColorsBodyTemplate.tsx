import { useThemeStore } from '@/store/themeStore'
import { DataPage } from '@/components/templates/datapage/DataPage'
import {
  buildDarkAccentScale,
  buildDarkPalette,
  buildDarkPrimary,
  DARK_ACCENT_ROLES,
  DARK_NEUTRAL_ROLES,
  DARK_NEUTRAL_SCALE,
  formatOklch,
  SCALE_STEP_USES,
  type ColorScale,
} from '@/lib/darkTheme'
import { StatusBadge, type StatusTone } from '@/components/patterns/status/StatusBadge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export interface ColorsBodyTemplateProps {
  theme?: React.CSSProperties
  breadcrumb?: React.ReactNode
}

const tonalTokenDefs = [
  {
    name: 'border',
    bg: 'bg-border',
    fg: 'text-foreground',
    variable: '--border',
    lightL: 0.922,
    lightF: 0.04,
  },
  {
    name: 'input',
    bg: 'bg-input',
    fg: 'text-foreground',
    variable: '--input',
    lightL: 0.922,
    lightF: 0.04,
  },
  {
    name: 'muted',
    bg: 'bg-muted',
    fg: 'text-muted-foreground',
    variable: '--muted',
    lightL: 0.97,
    lightF: 0.02,
  },
  {
    name: 'secondary',
    bg: 'bg-secondary',
    fg: 'text-secondary-foreground',
    variable: '--secondary',
    lightL: 0.97,
    lightF: 0.02,
  },
  {
    name: 'accent',
    bg: 'bg-accent',
    fg: 'text-accent-foreground',
    variable: '--accent',
    lightL: 0.97,
    lightF: 0.04,
  },
] as const

const darkPalette = buildDarkPalette()

const fixedNeutralTokens = [
  { name: 'background', bg: 'bg-background', fg: 'text-foreground', variable: '--background' },
  { name: 'foreground', bg: 'bg-foreground', fg: 'text-background', variable: '--foreground' },
  { name: 'card', bg: 'bg-card', fg: 'text-card-foreground', variable: '--card' },
]

const statusMeanings: { tone: StatusTone; use: string; text: string; fill: string }[] = [
  { tone: 'success', use: 'Healthy, active, done', text: 'success', fill: 'success-muted' },
  { tone: 'warning', use: 'Needs attention, pending', text: 'warning', fill: 'warning-muted' },
  { tone: 'danger', use: 'Failed, critical', text: 'destructive', fill: 'destructive-muted' },
  { tone: 'info', use: 'In progress, invited', text: 'info', fill: 'info-muted' },
  {
    tone: 'neutral',
    use: 'Inactive, closed, unknown',
    text: 'secondary-foreground',
    fill: 'secondary',
  },
]

function tokensAtStep(roles: Record<string, number>, position: number) {
  return Object.keys(roles)
    .filter((name) => roles[name] === position)
    .join(', ')
}

const chartTokens = ['bg-chart-1', 'bg-chart-2', 'bg-chart-3', 'bg-chart-4', 'bg-chart-5']

function ColorSwatch({
  bg,
  fg,
  name,
  variable,
  formula,
}: {
  bg: string
  /** Leave out for a colour that never sits behind text. */
  fg?: string
  name: string
  variable: string
  formula?: string
}) {
  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-border">
      <div className={`${bg} flex h-14 items-center justify-center`}>
        {fg && <span className={`${fg} text-sm font-semibold`}>Aa</span>}
      </div>
      <div className="bg-card px-3 py-2 space-y-0.5">
        <p className="text-xs font-medium">{name}</p>
        <p className="text-xs text-muted-foreground font-mono">{variable}</p>
        {formula && <p className="text-xs text-muted-foreground font-mono">{formula}</p>}
      </div>
    </div>
  )
}

function ScaleRow({ name, scale }: { name: string; scale: ColorScale }) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium">{name}</p>
      <div className="grid grid-cols-6 gap-1 sm:grid-cols-12">
        {scale.map((color, i) => (
          <div key={SCALE_STEP_USES[i]} className="space-y-1">
            <div
              className="h-10 rounded-[var(--radius)] border border-border"
              style={{ background: formatOklch(color) }}
            />
            <p className="text-center font-mono text-xs text-muted-foreground">{i + 1}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ColorsBodyTemplate({ theme, breadcrumb }: ColorsBodyTemplateProps) {
  const { primaryHue, primaryChroma } = useThemeStore((s) => s.global)
  const darkPrimary = buildDarkPrimary(primaryHue, primaryChroma)

  const primaryDerived = [
    {
      name: 'primary',
      bg: 'bg-primary',
      fg: 'text-primary-foreground',
      variable: '--primary',
      formula: `light oklch(0.52 ${primaryChroma.toFixed(3)} ${primaryHue}) · dark ${formatOklch(darkPrimary.primary)}`,
    },
    {
      name: 'link',
      bg: 'bg-card',
      fg: 'text-link',
      variable: '--link',
      formula: `light oklch(0.52 ${primaryChroma.toFixed(3)} ${primaryHue}) · dark ${formatOklch(darkPrimary.link)}`,
    },
    {
      name: 'ring',
      bg: 'bg-ring',
      variable: '--ring',
      formula: `light oklch(0.50 ${primaryChroma.toFixed(3)} ${primaryHue}) · dark ${formatOklch(darkPrimary.ring)}`,
    },
    {
      name: 'sidebar-primary',
      bg: 'bg-(--sidebar-primary)',
      fg: 'text-primary-foreground',
      variable: '--sidebar-primary',
      formula: `light oklch(0.488 ${primaryChroma.toFixed(3)} ${primaryHue}) · dark ${formatOklch(darkPrimary['sidebar-primary'])}`,
    },
    {
      name: 'primary-foreground',
      bg: 'bg-primary-foreground',
      fg: 'text-foreground',
      variable: '--primary-foreground',
      formula: `light oklch(0.985 0 0) · dark ${formatOklch(darkPrimary['primary-foreground'])}`,
    },
  ]

  return (
    <DataPage className="layout-colors" style={theme}>
      <DataPage.Header>
        <DataPage.TitleBlock
          breadcrumb={breadcrumb}
          title="Colors"
          description="Design token color palette and derivation rules for the active theme"
        />
      </DataPage.Header>

      <DataPage.Content className="space-y-[var(--designkit-panel-gap)]">
        {/* Dark scales */}
        <Card className="rounded-lg border border-border ring-0">
          <CardHeader>
            <CardTitle>Dark scales — 12 steps, one use each</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ScaleRow name="Neutral" scale={DARK_NEUTRAL_SCALE} />
            <ScaleRow name="Accent" scale={buildDarkAccentScale(primaryHue, primaryChroma)} />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Step</TableHead>
                  <TableHead>Use</TableHead>
                  <TableHead>Neutral tokens</TableHead>
                  <TableHead>Accent tokens</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SCALE_STEP_USES.map((use, i) => (
                  <TableRow key={use}>
                    <TableCell className="font-mono">{i + 1}</TableCell>
                    <TableCell>{use}</TableCell>
                    <TableCell className="whitespace-normal font-mono text-xs text-muted-foreground">
                      {tokensAtStep(DARK_NEUTRAL_ROLES, i + 1) || '—'}
                    </TableCell>
                    <TableCell className="whitespace-normal font-mono text-xs text-muted-foreground">
                      {tokensAtStep(DARK_ACCENT_ROLES, i + 1) || '—'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="text-xs text-muted-foreground">
              Find the use, then take a token on that step. If no step fits, do not add a colour
              outside the scales. Text on a solid accent fill is neutral step 1.
            </p>
          </CardContent>
        </Card>

        {/* Primary derived chain */}
        <Card className="rounded-lg border border-border ring-0">
          <CardHeader>
            <CardTitle>Primary — controlled by hue &amp; chroma</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-[var(--radius)] bg-muted px-3 py-2 text-xs font-mono text-muted-foreground">
              hue: <span className="text-foreground">{primaryHue}</span>
              {'  '}chroma: <span className="text-foreground">{primaryChroma.toFixed(3)}</span>
              {'  '}→{'  '}
              <span className="text-foreground">oklch(L, chroma, hue)</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {primaryDerived.map((t) => (
                <ColorSwatch key={t.name} {...t} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Light changes lightness only. Dark takes steps 8, 9 and 11 of the accent scale.
            </p>
          </CardContent>
        </Card>

        {/* Status and chart — fixed */}
        <Card className="rounded-lg border border-border ring-0">
          <CardHeader>
            <CardTitle>Status and chart — fixed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>StatusBadge tone</TableHead>
                  <TableHead>Use for</TableHead>
                  <TableHead>Text and icon</TableHead>
                  <TableHead>Fill</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {statusMeanings.map(({ tone, use, text, fill }) => (
                  <TableRow key={tone}>
                    <TableCell>
                      <StatusBadge tone={tone}>{tone}</StatusBadge>
                    </TableCell>
                    <TableCell>{use}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {text}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {fill}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="grid grid-cols-5 gap-1">
              {chartTokens.map((bg, i) => (
                <div key={bg} className="space-y-1">
                  <div className={`${bg} h-10 rounded-[var(--radius)]`} />
                  <p className="text-center font-mono text-xs text-muted-foreground">
                    chart-{i + 1}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Use chart colours in this order. Status colours are for states, never for a series.
            </p>
          </CardContent>
        </Card>

        {/* Destructive — fixed */}
        <Card className="rounded-lg border border-border ring-0">
          <CardHeader>
            <CardTitle>Destructive — fixed red</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <ColorSwatch
                bg="bg-destructive"
                fg="text-destructive-foreground"
                name="destructive"
                variable="--destructive"
                formula="light oklch(0.515 0.245 27.3) · dark oklch(0.780 0.1281 22)"
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Fixed at hue 27 (red). Not affected by theme controls.
            </p>
          </CardContent>
        </Card>

        {/* Tonal surface — derived */}
        <Card className="rounded-lg border border-border ring-0">
          <CardHeader>
            <CardTitle>Tonal surface</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-[var(--radius)] bg-muted px-3 py-2 text-xs font-mono text-muted-foreground">
              oklch(L, <span className="text-foreground">chroma × factor</span>, {primaryHue})
              {'  · '}light only; dark uses the neutral scale
            </div>
            <div className="overflow-hidden rounded-[var(--radius)] border border-border divide-y divide-border text-xs font-mono">
              <div className="grid grid-cols-[7rem_1fr_1fr] bg-muted/50 px-3 py-1.5 text-muted-foreground">
                <span>token</span>
                <span>light</span>
                <span>dark</span>
              </div>
              {tonalTokenDefs.map((t) => (
                <div
                  key={t.name}
                  className="grid grid-cols-[7rem_1fr_1fr] items-center gap-x-3 px-3 py-2"
                >
                  <div className="flex items-center gap-2">
                    <div className={`${t.bg} h-5 w-5 shrink-0 rounded border border-border`} />
                    <span className="font-medium text-foreground">{t.name}</span>
                  </div>
                  <span className="text-muted-foreground">
                    oklch({t.lightL}{' '}
                    <span className="text-foreground">{(primaryChroma * t.lightF).toFixed(4)}</span>{' '}
                    {primaryHue})
                  </span>
                  <span className="text-muted-foreground">{formatOklch(darkPalette[t.name])}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fixed neutrals */}
        <Card className="rounded-lg border border-border ring-0">
          <CardHeader>
            <CardTitle>Fixed neutral</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {fixedNeutralTokens.map((t) => (
                <ColorSwatch key={t.name} bg={t.bg} fg={t.fg} name={t.name} variable={t.variable} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Unaffected by hue &amp; chroma controls.
            </p>
          </CardContent>
        </Card>
      </DataPage.Content>
    </DataPage>
  )
}
