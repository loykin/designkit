import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

/** Fields and actions share one width, so the submit button stays next to the fields it submits. */
const FORM_WIDTH = 'max-w-2xl'

export interface FormFieldsProps {
  /** Pass `max-w-none` inside a container that already limits the width, such as a card column. */
  className?: string
  children: React.ReactNode
}

/** The column of fields inside a form section. Owns the spacing between fields and their width. */
export function FormFields({ className, children }: FormFieldsProps) {
  return <div className={cn(FORM_WIDTH, 'space-y-6', className)}>{children}</div>
}

export interface FormFieldProps {
  label: React.ReactNode
  htmlFor: string
  /** Validation failure for this field. Takes precedence over `helperText`. */
  error?: React.ReactNode
  /** Non-error supporting text shown when there is no `error`. */
  helperText?: React.ReactNode
  className?: string
  children: React.ReactNode
}

/**
 * The label + control + helper/error wrapper every stacked form field uses
 * (see the form-workflow guide contract). Compose the control itself
 * (`Input`, `Select`, …) as `children`; this owns only the surrounding shape.
 */
export function FormField({ label, htmlFor, error, helperText, className, children }: FormFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? (
        <p className="text-sm text-destructive">{error}</p>
      ) : helperText ? (
        <p className="text-sm text-muted-foreground">{helperText}</p>
      ) : null}
    </div>
  )
}

export interface FormActionsProps {
  /** Optional status or form-level message, left-aligned before the buttons. */
  status?: React.ReactNode
  cancelLabel?: React.ReactNode
  onCancel?: () => void
  cancelDisabled?: boolean
  submitLabel: React.ReactNode
  submitDisabled?: boolean
  className?: string
}

/**
 * The bottom action row every stacked form ends with: an optional status
 * message, then Cancel before the right-aligned primary submit action, per
 * the form-workflow guide contract. Always renders the divider above the
 * actions — do not add a second one around this component.
 */
export function FormActions({
  status,
  cancelLabel = 'Cancel',
  onCancel,
  cancelDisabled,
  submitLabel,
  submitDisabled,
  className,
}: FormActionsProps) {
  return (
    <div
      className={cn(
        FORM_WIDTH,
        'flex items-center gap-2 border-t border-border pt-(--designkit-panel-gap)',
        status ? 'justify-between' : 'justify-end',
        className,
      )}
    >
      {status && (
        <p className="text-sm text-muted-foreground" role="status">
          {status}
        </p>
      )}
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={cancelDisabled}
        >
          {cancelLabel}
        </Button>
        <Button type="submit" disabled={submitDisabled}>
          {submitLabel}
        </Button>
      </div>
    </div>
  )
}
