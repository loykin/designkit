import { DataBodyTemplate, buildTopBar } from '@loykin/designkit'
import { FormField, FormFields, Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch } from '@loykin/designkit'
import type { TemplateCodeContext } from '../../code'

export function FormStackedBodyTemplateDemo({ theme, topBarShow, topBarVariant, topBarBg }: { theme?: React.CSSProperties; topBarShow?: string; topBarVariant?: string; topBarBg?: string }) {
  return (
    <DataBodyTemplate
      theme={theme}
      topBar={buildTopBar({ topBarShow, topBarVariant, topBarBg, left: 'Pages / Form / Stacked' })}
      title="Settings"
      description="Manage your account and preferences."
    >
      <DataBodyTemplate.Group
        layout="stacked"
        title="Profile"
        description="How you appear to others on the platform."
      >
        <form onSubmit={(e) => e.preventDefault()}>
          <FormFields>
            <FormField label="Display Name" htmlFor="display-name">
              <Input id="display-name" defaultValue="Sarah Kim" className="h-8 text-sm" />
            </FormField>
            <FormField label="Email" htmlFor="stacked-email" helperText="Contact support to change your email address.">
              <Input id="stacked-email" type="email" defaultValue="sarah@acme.com" className="h-8 text-sm" disabled />
            </FormField>
            <FormField label="Bio" htmlFor="stacked-bio">
              <textarea
                id="stacked-bio"
                className="w-full h-20 resize-none rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm dark:bg-input/30 focus:outline-none focus:ring-2 focus:ring-ring"
                defaultValue="Frontend engineer focused on design systems."
              />
            </FormField>
            <div className="flex justify-end">
              <Button type="submit">Save Profile</Button>
            </div>
          </FormFields>
        </form>
      </DataBodyTemplate.Group>

      <DataBodyTemplate.Group
        layout="stacked"
        title="Appearance"
        description="Customize how the interface looks for you."
      >
        <form onSubmit={(e) => e.preventDefault()}>
          <FormFields>
            <FormField label="Theme" htmlFor="theme-select">
              <Select defaultValue="system">
                <SelectTrigger id="theme-select" className="h-8 w-full text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="system">System</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
            <FormField label="Language" htmlFor="language-select">
              <Select defaultValue="en">
                <SelectTrigger id="language-select" className="h-8 w-full text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ko">한국어</SelectItem>
                  <SelectItem value="ja">日本語</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Compact mode</p>
                <p className="text-xs text-muted-foreground">Reduce spacing across the interface.</p>
              </div>
              <Switch />
            </div>
            <div className="flex justify-end">
              <Button type="submit">Save Appearance</Button>
            </div>
          </FormFields>
        </form>
      </DataBodyTemplate.Group>

      <DataBodyTemplate.Group
        layout="stacked"
        title="Privacy & Data"
        description="Manage how your data is collected and used."
      >
        <FormFields>
          {[
            { label: 'Usage analytics', desc: 'Share anonymous usage data to improve the product.', on: true },
            { label: 'Crash reports', desc: 'Automatically send crash logs to our team.', on: true },
            { label: 'Marketing emails', desc: 'Receive updates on new features and promotions.', on: false },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch defaultChecked={item.on} />
            </div>
          ))}
        </FormFields>
      </DataBodyTemplate.Group>

      <DataBodyTemplate.Group
        layout="stacked"
        title="Danger Zone"
        description="Irreversible actions. Proceed with caution."
        danger
      >
        <FormFields>
          <div className="flex items-center justify-between rounded-[var(--radius)] border border-destructive/40 bg-destructive/5 px-4 py-3">
            <div>
              <p className="text-sm font-medium">Delete Account</p>
              <p className="text-xs text-muted-foreground">Permanently remove all your data.</p>
            </div>
            <Button type="button" variant="destructive" className="ml-4 shrink-0">
              Delete
            </Button>
          </div>
        </FormFields>
      </DataBodyTemplate.Group>
    </DataBodyTemplate>
  )
}

export function buildFormStackedBodyTemplateCode({
  themeProp,
  layoutClassName,
}: TemplateCodeContext) {
  return [
    `import { DataBodyTemplate } from '@loykin/designkit'`,
    `import '@loykin/designkit/styles'`,
    '',
    `export function MyPage() {`,
    `  return (`,
    `    <DataBodyTemplate${themeProp}`,
    `      className="${layoutClassName}"`,
    `      title="Settings"`,
    `    >`,
    `      <DataBodyTemplate.Group layout="stacked" title="Profile">`,
    `        <form onSubmit={handleSubmit}>`,
    `          {/* form fields */}`,
    `          <button type="submit">Save Profile</button>`,
    `        </form>`,
    `      </DataBodyTemplate.Group>`,
    `    </DataBodyTemplate>`,
    `  )`,
    `}`,
  ].join('\n')
}
