import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Elevation = 'flat' | 'sm' | 'md'

const elevations: Record<Elevation, string> = {
  flat: 'shadow-none',
  sm: 'shadow-xs',
  md: 'shadow-md',
}

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: Elevation
  bordered?: boolean
}

export function Card({
  className,
  elevation = 'md',
  bordered = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface rounded-xl',
        bordered && 'border border-line',
        elevations[elevation],
        className
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex flex-col gap-1.5 px-5 pt-5 pb-2', className)} {...props} />
  )
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('text-base font-semibold leading-tight text-ink', className)} {...props} />
  )
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm leading-relaxed text-ink-soft', className)} {...props} />
}

export function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 py-4', className)} {...props} />
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center px-5 pt-2 pb-5', className)} {...props} />
}
