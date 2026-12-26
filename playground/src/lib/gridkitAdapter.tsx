import type { ComponentProps, ReactElement } from 'react'
import { createShadcnAdapter } from '@loykin/gridkit/adapters/shadcn'
import {
  Badge,
  Button,
  Checkbox,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@loykin/designkit'

// The adapter speaks Radix (`asChild`, checked="indeterminate"); DesignKit's primitives are Base UI.
function GridPopoverTrigger({
  asChild,
  children,
  ...props
}: ComponentProps<typeof PopoverTrigger> & { asChild?: boolean }) {
  return asChild ? (
    <PopoverTrigger {...props} render={children as ReactElement} />
  ) : (
    <PopoverTrigger {...props}>{children}</PopoverTrigger>
  )
}

function GridCheckbox({
  checked,
  ...props
}: Omit<ComponentProps<typeof Checkbox>, 'checked'> & { checked?: boolean | 'indeterminate' }) {
  const indeterminate = checked === 'indeterminate'
  return <Checkbox {...props} checked={!indeterminate && checked} indeterminate={indeterminate} />
}

/** Draws every GridKit view with DesignKit's components: 14px text and 40px rows by default. */
export const gridkitAdapter = createShadcnAdapter(
  {
    Badge,
    Button,
    Checkbox: GridCheckbox,
    Input,
    Popover,
    PopoverContent,
    PopoverTrigger: GridPopoverTrigger,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  },
  // DesignKit's cards and headers use 12px side padding; the adapter's default is 8.
  { metrics: { cellPaddingX: 12 } },
)
