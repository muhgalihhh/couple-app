import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatIDR(value: number | null | undefined) {
  if (value == null) return 'Rp 0'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatDateID(
  iso: string,
  opts: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }
) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', opts)
}

export function formatTime(time: string | null) {
  if (!time) return null
  return time.slice(0, 5) // HH:MM dari HH:MM:SS
}

export function daysFromNow(iso: string): number {
  const target = new Date(iso + 'T00:00:00').getTime()
  const today = new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00').getTime()
  return Math.round((target - today) / 86400000)
}
