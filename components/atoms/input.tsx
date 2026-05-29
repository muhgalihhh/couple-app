import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean
  leftIcon?: ReactNode
  rightSlot?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, leftIcon, rightSlot, ...props }, ref) => {
    const hasLeft = Boolean(leftIcon)
    const hasRight = Boolean(rightSlot)

    return (
      <div className="relative w-full">
        {hasLeft && (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          className={cn(
            'h-13 w-full rounded-md border bg-surface text-sm text-ink',
            'placeholder:text-ink-soft',
            'border-line',
            'transition focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15',
            'disabled:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-70',
            hasLeft ? 'pl-11' : 'pl-4',
            hasRight ? 'pr-11' : 'pr-4',
            invalid && 'border-danger focus:border-danger focus:ring-danger/15',
            className
          )}
          aria-invalid={invalid || undefined}
          {...props}
        />
        {hasRight && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft">
            {rightSlot}
          </span>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'
