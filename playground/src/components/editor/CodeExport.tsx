import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useThemeStore,
} from '@loykin/designkit'
import { TEMPLATES, getTemplateDefinition } from '~/templates'
import { Code2 } from 'lucide-react'
import { buildTemplateTheme, type DensityId, type TemplateOverride } from '@loykin/designkit'
import type { PlaygroundTemplateId } from '~/templates'
import { CodeBlock } from './CodeBlock'
import { useMemo } from 'react'

function radiusVarLines(r: number): string[] {
  return [
    `  --designkit-radius:       ${r}rem;`,
    `  --radius:          ${r}rem;`,
    `  --radius-sm:  ${(r * 0.6).toFixed(4)}rem;`,
    `  --radius-md:  ${(r * 0.8).toFixed(4)}rem;`,
    `  --radius-lg:  ${r}rem;`,
    `  --radius-xl:  ${(r * 1.4).toFixed(4)}rem;`,
  ]
}

function colorVarLines(chroma: number, hue: number): string[] {
  return [
    `  --designkit-primary:                    oklch(0.52 ${chroma} ${hue});`,
    `  --designkit-primary-foreground:         oklch(0.985 0 0);`,
    `  --designkit-ring:                       oklch(0.5 ${chroma} ${hue});`,
    `  --primary:             oklch(0.52 ${chroma} ${hue});`,
    `  --primary-foreground:  oklch(0.985 0 0);`,
    `  --ring:                oklch(0.5 ${chroma} ${hue});`,
  ]
}

function darkColorVarLines(chroma: number, hue: number): string[] {
  const theme = buildTemplateTheme(
    { radius: 0, primaryHue: hue, primaryChroma: chroma, darkMode: true },
    {},
  ) as Record<string, string>
  const names = ['primary', 'primary-foreground', 'ring']
  return ['--designkit-', '--'].flatMap((prefix) =>
    names.map((name) => `  ${prefix}${name}: ${theme[`${prefix}${name}`]};`),
  )
}

function typographyVarLines(fontScale: number, lineHeight: number): string[] {
  return [
    `  --designkit-font-scale:  ${fontScale};`,
    `  --designkit-line-height: ${lineHeight};`,
    `  --designkit-text-xs:     calc(0.75rem * ${fontScale});`,
    `  --designkit-text-sm:     calc(0.875rem * ${fontScale});`,
    `  --designkit-text-base:   calc(1rem * ${fontScale});`,
    `  --designkit-text-lg:     calc(1.125rem * ${fontScale});`,
    `  --designkit-text-xl:     calc(1.25rem * ${fontScale});`,
    `  --designkit-leading-xs:  calc(1rem * ${lineHeight});`,
    `  --designkit-leading-sm:  calc(1.25rem * ${lineHeight});`,
    `  --designkit-leading-base:calc(1.5rem * ${lineHeight});`,
    `  --designkit-leading-lg:  calc(1.75rem * ${lineHeight});`,
    `  --designkit-leading-xl:  calc(1.75rem * ${lineHeight});`,
  ]
}

function densityVarLines(
  density: DensityId,
  overrides: Pick<TemplateOverride, 'pagePaddingY' | 'panelGap' | 'toolbarHeight'> = {},
): string[] {
  const values = {
    compact: {
      density: 0.85,
      pagePaddingY: '0.75rem',
      panelGap: '0.75rem',
      toolbarHeight: '2.5rem',
    },
    default: {
      density: 1,
      pagePaddingY: '1rem',
      panelGap: '1rem',
      toolbarHeight: '2.75rem',
    },
    comfortable: {
      density: 1.15,
      pagePaddingY: '1.25rem',
      panelGap: '1.25rem',
      toolbarHeight: '3rem',
    },
  }[density]

  return [
    `  --designkit-density:        ${values.density};`,
    `  --designkit-page-padding-x: 1.5rem;`,
    `  --designkit-page-padding-y: ${overrides.pagePaddingY ?? values.pagePaddingY};`,
    `  --designkit-panel-gap:      ${overrides.panelGap ?? values.panelGap};`,
    `  --designkit-toolbar-height: ${overrides.toolbarHeight ?? values.toolbarHeight};`,
  ]
}

function buildCSSCode(
  globalRadius: number,
  globalChroma: number,
  globalHue: number,
  fontScale: number,
  lineHeight: number,
  density: DensityId,
  layoutClassName: string,
  ov: TemplateOverride,
): string {
  const global = [
    ':root {',
    ...radiusVarLines(globalRadius),
    ...colorVarLines(globalChroma, globalHue),
    ...typographyVarLines(fontScale, lineHeight),
    ...densityVarLines(density),
    '}',
    '',
    '.dark {',
    ...darkColorVarLines(globalChroma, globalHue),
    '}',
  ].join('\n')

  const overrideLines: string[] = []
  if (ov.radius !== undefined) overrideLines.push(...radiusVarLines(ov.radius))
  if (ov.primaryChroma !== undefined)
    overrideLines.push(...colorVarLines(ov.primaryChroma, globalHue))
  if (
    ov.density !== undefined ||
    ov.pagePaddingY !== undefined ||
    ov.panelGap !== undefined ||
    ov.toolbarHeight !== undefined
  ) {
    overrideLines.push(...densityVarLines(ov.density ?? density, ov))
  }

  const override = overrideLines.length
    ? ['\n' + `.${layoutClassName} {`, ...overrideLines, '}'].join('\n')
    : ''

  const darkOverride =
    ov.primaryChroma !== undefined
      ? [
          '\n',
          `.dark .${layoutClassName} {`,
          ...darkColorVarLines(ov.primaryChroma, globalHue),
          '}',
        ].join('\n')
      : ''

  return global + override + darkOverride
}

function buildThemeProp(ov: TemplateOverride, globalHue: number): string {
  const themeEntries: string[] = []
  if (ov.radius !== undefined) {
    themeEntries.push(`    '--designkit-radius': '${ov.radius}rem',`)
    themeEntries.push(`    '--radius': '${ov.radius}rem',`)
  }
  if (ov.primaryChroma !== undefined) {
    themeEntries.push(`    '--designkit-primary': 'oklch(0.52 ${ov.primaryChroma} ${globalHue})',`)
    themeEntries.push(`    '--primary': 'oklch(0.52 ${ov.primaryChroma} ${globalHue})',`)
  }
  if (ov.density !== undefined) {
    themeEntries.push(
      `    '--designkit-density': '${ov.density === 'compact' ? 0.85 : ov.density === 'comfortable' ? 1.15 : 1}',`,
    )
  }
  if (ov.pagePaddingY !== undefined) {
    themeEntries.push(`    '--designkit-page-padding-y': '${ov.pagePaddingY}',`)
  }
  if (ov.panelGap !== undefined) {
    themeEntries.push(`    '--designkit-panel-gap': '${ov.panelGap}',`)
  }
  if (ov.toolbarHeight !== undefined) {
    themeEntries.push(`    '--designkit-toolbar-height': '${ov.toolbarHeight}',`)
  }

  return themeEntries.length ? `\n  theme={{\n${themeEntries.join('\n')}\n  }}` : ''
}

function buildComponentCode(
  tmplId: PlaygroundTemplateId,
  ov: TemplateOverride,
  globalHue: number,
): string {
  const definition = getTemplateDefinition(tmplId)
  if (!definition) return ''

  const themeProp = buildThemeProp(ov, globalHue)
  const template = TEMPLATES.find((item) => item.id === tmplId)

  return (
    template?.buildCode?.({
      definition,
      themeProp,
      layoutClassName: definition.layoutClassName,
    }) ?? ''
  )
}

function CodeExportContent({ activeTemplate }: { activeTemplate: PlaygroundTemplateId }) {
  const { global: g, overrides } = useThemeStore()
  const ov = overrides[activeTemplate] ?? {}
  const definition = getTemplateDefinition(activeTemplate)
  const layoutClassName = definition?.layoutClassName ?? `layout-${activeTemplate}`

  const cssCode = useMemo(
    () =>
      buildCSSCode(
        g.radius,
        g.primaryChroma,
        g.primaryHue,
        g.fontScale,
        g.lineHeight,
        g.density,
        layoutClassName,
        ov,
      ),
    [
      g.density,
      g.fontScale,
      g.lineHeight,
      g.primaryChroma,
      g.primaryHue,
      g.radius,
      layoutClassName,
      ov,
    ],
  )

  const componentCode = useMemo(
    () => buildComponentCode(activeTemplate, ov, g.primaryHue),
    [activeTemplate, g.primaryHue, ov],
  )
  const previewCode = useMemo(
    () => TEMPLATES.find((item) => item.id === activeTemplate)?.sourceCode ?? '',
    [activeTemplate],
  )
  const aiGuide = useMemo(
    () => TEMPLATES.find((item) => item.id === activeTemplate)?.aiGuide ?? '',
    [activeTemplate],
  )
  const defaultTab = aiGuide ? 'guide' : previewCode ? 'preview' : componentCode ? 'starter' : 'css'

  return (
    <SheetContent className="data-[side=right]:w-[min(90vw,760px)] data-[side=right]:sm:max-w-190 flex flex-col gap-0 p-0">
      <SheetHeader className="px-6 py-4 border-b shrink-0">
        <SheetTitle className="text-sm">
          {aiGuide ? 'Guide & Export' : 'Export'} —{' '}
          <span className="capitalize text-muted-foreground font-normal">{activeTemplate}</span>
        </SheetTitle>
      </SheetHeader>

      <div className="flex-1 overflow-auto px-6 py-4">
        <Tabs key={activeTemplate} defaultValue={defaultTab}>
          <TabsList className="mb-4">
            {aiGuide && <TabsTrigger value="guide">AI Guide</TabsTrigger>}
            <TabsTrigger value="css">CSS Variables</TabsTrigger>
            {previewCode && <TabsTrigger value="preview">Preview source</TabsTrigger>}
            {componentCode && <TabsTrigger value="starter">Starter</TabsTrigger>}
          </TabsList>

          {aiGuide && (
            <TabsContent value="guide" className="space-y-3 mt-0">
              <p className="text-xs text-muted-foreground">
                Copy this contract into an AI task before asking it to implement or revise a
                resource-management page.
              </p>
              <CodeBlock code={aiGuide} language="text" />
            </TabsContent>
          )}

          <TabsContent value="css" className="space-y-3 mt-0">
            <p className="text-xs text-muted-foreground">
              Add to your project's <code className="bg-muted px-1 rounded">globals.css</code> or
              shadow the variables per-template using{' '}
              <code className="bg-muted px-1 rounded">.layout-{activeTemplate}</code>.
            </p>
            <CodeBlock code={cssCode} language="css" />
          </TabsContent>

          {previewCode && (
            <TabsContent value="preview" className="space-y-3 mt-0">
              <p className="text-xs text-muted-foreground">
                This is the exact playground source used to render the selected preview, including
                its sample data and supporting components.
              </p>
              <CodeBlock code={previewCode} language="tsx" />
            </TabsContent>
          )}

          {componentCode && (
            <TabsContent value="starter" className="space-y-3 mt-0">
              <p className="text-xs text-muted-foreground">
                A smaller consumer starting point. Use Preview source when you need to reproduce the
                screen exactly.
              </p>
              <CodeBlock code={componentCode} language="tsx" />
              <div className="rounded-md border p-3 bg-muted/30 space-y-1">
                <p className="text-xs font-medium">Current settings</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground font-mono mt-1">
                  <span>Global radius</span>
                  <span>{g.radius}rem</span>
                  {ov.radius !== undefined && (
                    <>
                      <span>{activeTemplate} radius</span>
                      <span>{ov.radius}rem</span>
                    </>
                  )}
                  {ov.density !== undefined && (
                    <>
                      <span>{activeTemplate} density</span>
                      <span>{ov.density}</span>
                    </>
                  )}
                  {ov.panelGap !== undefined && (
                    <>
                      <span>{activeTemplate} gap</span>
                      <span>{ov.panelGap}</span>
                    </>
                  )}
                  <span>Hue</span>
                  <span>{g.primaryHue}°</span>
                  <span>Chroma</span>
                  <span>{g.primaryChroma.toFixed(3)}</span>
                  <span>Font scale</span>
                  <span>{g.fontScale.toFixed(2)}</span>
                  <span>Line height</span>
                  <span>{g.lineHeight.toFixed(2)}</span>
                  <span>Density</span>
                  <span>{g.density}</span>
                </div>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </SheetContent>
  )
}

export function CodeExport({ activeTemplate }: { activeTemplate: PlaygroundTemplateId }) {
  const hasAiGuide = Boolean(TEMPLATES.find((item) => item.id === activeTemplate)?.aiGuide)

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs" />}>
        <Code2 className="h-3.5 w-3.5" />
        {hasAiGuide ? 'Guide' : 'Code'}
      </SheetTrigger>
      <CodeExportContent activeTemplate={activeTemplate} />
    </Sheet>
  )
}
