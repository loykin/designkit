import { DataBodyTemplate, buildTopBar } from '@loykin/designkit'
import { FormField, FormFields, Button, Input, Switch } from '@loykin/designkit'
import type { TemplateCodeContext } from '../../code'

export function SectionedBodyTemplateDemo({ theme, topBarShow, topBarVariant, topBarBg }: { theme?: React.CSSProperties; topBarShow?: string; topBarVariant?: string; topBarBg?: string }) {
  return (
    <DataBodyTemplate
      theme={theme}
      topBar={buildTopBar({ topBarShow, topBarVariant, topBarBg, left: 'Pages / Sectioned' })}
      title="Workspace Settings"
      description="Section navigation connected to body panels."
    >
      <DataBodyTemplate.Section id="profile" label="Profile" description="Identity and contact">
        <DataBodyTemplate.Group
          layout="stacked"
          title="Profile"
          description="Public workspace details."
        >
          <form onSubmit={(e) => e.preventDefault()}>
            <FormFields>
              <FormField label="Workspace Name" htmlFor="workspace-name">
                <Input id="workspace-name" defaultValue="Acme Corp" className="h-8 text-sm" />
              </FormField>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Public profile</p>
                  <p className="text-sm text-muted-foreground">
                    Allow discovery in organization search.
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex justify-end">
                <Button type="submit">Save</Button>
              </div>
            </FormFields>
          </form>
        </DataBodyTemplate.Group>
      </DataBodyTemplate.Section>

      <DataBodyTemplate.Section id="security" label="Security" description="Password and access">
        <DataBodyTemplate.Group
          layout="stacked"
          title="Security"
          description="Password and authentication."
        >
          <FormFields>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Require two-factor authentication</p>
              <Switch />
            </div>
          </FormFields>
        </DataBodyTemplate.Group>
      </DataBodyTemplate.Section>

      <DataBodyTemplate.Section id="billing" label="Billing" description="Plan and invoices">
        <DataBodyTemplate.Group
          layout="stacked"
          title="Billing"
          description="Plan and invoice settings."
        >
          <Button variant="outline">
            Manage Plan
          </Button>
        </DataBodyTemplate.Group>
      </DataBodyTemplate.Section>
    </DataBodyTemplate>
  )
}

export function buildSectionedBodyTemplateCode({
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
    `      title="Workspace Settings"`,
    `      actions={<button type="button">Save</button>}`,
    `    >`,
    `      <DataBodyTemplate.Section id="profile" label="Profile" description="Identity and contact">`,
    `        <DataBodyTemplate.Group layout="stacked" title="Profile">`,
    `          {/* form fields */}`,
    `        </DataBodyTemplate.Group>`,
    `      </DataBodyTemplate.Section>`,
    ``,
    `      <DataBodyTemplate.Section id="security" label="Security" description="Password and access">`,
    `        <DataBodyTemplate.Group layout="stacked" title="Security">`,
    `          {/* security fields */}`,
    `        </DataBodyTemplate.Group>`,
    `      </DataBodyTemplate.Section>`,
    `    </DataBodyTemplate>`,
    `  )`,
    `}`,
  ].join('\n')
}
