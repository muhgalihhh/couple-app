'use client'

import { useState, forwardRef, type ReactNode } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Input, type InputProps } from '@/components/atoms/input'

interface PasswordInputProps extends Omit<InputProps, 'type' | 'rightSlot'> {
  leftIcon?: ReactNode
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ leftIcon, ...props }, ref) => {
    const [visible, setVisible] = useState(false)

    return (
      <Input
        ref={ref}
        type={visible ? 'text' : 'password'}
        leftIcon={leftIcon}
        rightSlot={
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-soft hover:bg-brand-softer hover:text-brand transition"
            aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'}
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
        {...props}
      />
    )
  }
)
PasswordInput.displayName = 'PasswordInput'
