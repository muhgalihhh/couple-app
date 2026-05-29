export interface PhotoFilter {
  key: string
  label: string
  /** CSS filter string — dipakai di canvas + preview */
  filter: string
}

export const PHOTO_FILTERS: PhotoFilter[] = [
  { key: 'original', label: 'Asli', filter: '' },
  {
    key: 'warm',
    label: 'Hangat',
    filter: 'sepia(0.2) saturate(1.4) hue-rotate(-10deg) brightness(1.02)',
  },
  {
    key: 'cool',
    label: 'Dingin',
    filter: 'saturate(1.2) hue-rotate(15deg) brightness(1.05)',
  },
  {
    key: 'dreamy',
    label: 'Dreamy',
    filter: 'brightness(1.1) saturate(1.3) contrast(0.92) blur(0.2px)',
  },
  {
    key: 'vintage',
    label: 'Vintage',
    filter: 'sepia(0.5) contrast(1.1) saturate(0.8) brightness(0.95)',
  },
  {
    key: 'cinema',
    label: 'Cinema',
    filter: 'contrast(1.25) saturate(1.15) brightness(0.93)',
  },
  {
    key: 'bw',
    label: 'B&W',
    filter: 'grayscale(1) contrast(1.1) brightness(1.02)',
  },
  {
    key: 'pop',
    label: 'Pop',
    filter: 'saturate(1.7) contrast(1.15) brightness(1.05)',
  },
]

export function getFilterCss(key: string): string {
  return PHOTO_FILTERS.find((f) => f.key === key)?.filter ?? ''
}
