import { type ReactNode, useId } from 'react'
import { Label } from '@/components/atoms/label'
import { cn } from '@/lib/utils'

interface FormFieldProps {
  label?: string
  required?: boolean
  helper?: ReactNode
  error?: ReactNode
  trailing?: ReactNode
  children: (id: string, invalid: boolean) => ReactNode
  className?: string
}

export function FormField({
  label,
  required,
  helper,
  error,
  trailing,
  children,
  className,
}: FormFieldProps) {
  const id = useId()
  const invalid = Boolean(error)

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {(label || trailing) && (
        <div className="flex items-center justify-between">
          {label && (
            <Label htmlFor={id} required={required}>
              {label}
            </Label>
          )}
          {trailing && <div className="text-xs">{trailing}</div>}
        </div>
      )}
      {children(id, invalid)}
      {(error || helper) && (
        <p className={cn('text-xs', error ? 'text-danger' : 'text-ink-soft')}>
          {error ?? helper}
        </p>
      )}
    </div>
  )
}
