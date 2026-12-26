import { DataBodyTemplate, buildTopBar } from '@loykin/designkit'
import { FormField, FormFields, Button, Input, Badge, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch } from '@loykin/designkit'
import type { TemplateCodeContext } from '../../code'

export function FormBodyTemplateDemo({ theme, topBarShow, topBarVariant, topBarBg }: { theme?: React.CSSProperties; topBarShow?: string; topBarVariant?: string; topBarBg?: string }) {
  return (
    <DataBodyTemplate
      theme={theme}
      topBar={buildTopBar({ topBarShow, topBarVariant, topBarBg, left: 'Pages / Form' })}
      title="Account Settings"
      description="Manage your account preferences and security."
    >
      <DataBodyTemplate.Group
        layout="horizontal"
        title="Profile"
        description="Your public-facing name and contact info."
      >
        <form onSubmit={(e) => e.preventDefault()}>
          <FormFields className="max-w-none">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="First Name" htmlFor="first-name">
                <Input id="first-name" defaultValue="Sarah" className="h-8 text-sm" />
              </FormField>
              <FormField label="Last Name" htmlFor="last-name">
                <Input id="last-name" defaultValue="Kim" className="h-8 text-sm" />
              </FormField>
            </div>
            <FormField label="Email" htmlFor="profile-email">
              <Input id="profile-email" type="email" defaultValue="sarah@acme.com" className="h-8 text-sm" />
            </FormField>
            <FormField label="Role" htmlFor="profile-role">
              <Select defaultValue="admin">
                <SelectTrigger id="profile-role" className="h-8 w-full text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
            <FormField label="Bio" htmlFor="profile-bio">
              <textarea
                id="profile-bio"
                className="w-full h-20 rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm dark:bg-input/30 resize-none focus:outline-none focus:ring-2 focus:ring-ring"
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
        layout="horizontal"
        title="Notifications"
        description="Choose when and how you get notified."
      >
        <div className="divide-y">
          {[
            { label: 'Comments on your posts', sub: 'When someone replies to a thread', on: true },
            { label: 'Mentions', sub: 'When someone @mentions you', on: true },
            { label: 'Weekly digest', sub: 'A weekly summary of activity', on: false },
            { label: 'Security alerts', sub: 'Login from new device', on: true },
            { label: 'Product updates', sub: 'New features and improvements', on: false },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.sub}</p>
              </div>
              <Switch defaultChecked={item.on} />
            </div>
          ))}
        </div>
      </DataBodyTemplate.Group>

      <DataBodyTemplate.Group
        layout="horizontal"
        title="Security"
        description="Password and authentication settings."
      >
        <div className="space-y-4">
          <form onSubmit={(e) => e.preventDefault()}>
            <FormFields className="max-w-none">
              <FormField label="Current Password" htmlFor="current-password">
                <Input id="current-password" type="password" placeholder="••••••••" className="h-8 text-sm" />
              </FormField>
              <div className="grid grid-cols-2 gap-4">
                <FormField label="New Password" htmlFor="new-password">
                  <Input id="new-password" type="password" placeholder="••••••••" className="h-8 text-sm" />
                </FormField>
                <FormField label="Confirm" htmlFor="confirm-password">
                  <Input id="confirm-password" type="password" placeholder="••••••••" className="h-8 text-sm" />
                </FormField>
              </div>
              <div className="flex justify-end">
                <Button type="submit">Update Password</Button>
              </div>
            </FormFields>
          </form>
          <div className="flex items-center justify-between p-3 rounded-(--radius) border">
            <div>
              <p className="text-sm font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Require OTP on every login</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">Disabled</Badge>
              <Button type="button">Enable</Button>
            </div>
          </div>
        </div>
      </DataBodyTemplate.Group>

      <DataBodyTemplate.Group
        layout="horizontal"
        title="Danger Zone"
        description="Irreversible actions. Proceed with caution."
        danger
      >
        <div className="flex items-center justify-between p-3 rounded-(--radius) border border-destructive/40 bg-destructive/5">
          <div>
            <p className="text-sm font-medium">Delete Account</p>
            <p className="text-sm text-muted-foreground">
              Permanently delete your account and all data.
            </p>
          </div>
          <Button type="button" variant="destructive">
            Delete Account
          </Button>
        </div>
      </DataBodyTemplate.Group>
    </DataBodyTemplate>
  )
}

export function buildFormBodyTemplateCode({ themeProp, layoutClassName }: TemplateCodeContext) {
  return [
    `import { DataBodyTemplate } from '@loykin/designkit'`,
    `import '@loykin/designkit/styles'`,
    '',
    `export function MyPage() {`,
    `  return (`,
    `    <DataBodyTemplate${themeProp}`,
    `      className="${layoutClassName}"`,
    `      title="Account Settings"`,
    `    >`,
    `      <DataBodyTemplate.Group layout="horizontal" title="Profile">`,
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
