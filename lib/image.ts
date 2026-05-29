/**
 * Client-side image processing: resize + filter + compress.
 * Berjalan di browser via Canvas API.
 */

export interface ProcessOptions {
  /** Sisi terpanjang maksimal dalam px (default 1600) */
  maxDimension?: number
  /** 0..1, JPEG/WEBP quality (default 0.85) */
  quality?: number
  /** CSS filter string (mis. "sepia(0.5) saturate(1.2)") */
  filter?: string
  /** Output MIME (default image/jpeg) */
  mimeType?: 'image/jpeg' | 'image/webp' | 'image/png'
}

export interface ProcessedImage {
  blob: Blob
  width: number
  height: number
  sizeKB: number
  mimeType: string
}

export async function processImage(
  source: File | Blob,
  options: ProcessOptions = {}
): Promise<ProcessedImage> {
  const {
    maxDimension = 1600,
    quality = 0.85,
    filter,
    mimeType = 'image/jpeg',
  } = options

  const img = await loadImage(source)
  const { width, height } = scaleDown(
    img.naturalWidth,
    img.naturalHeight,
    maxDimension
  )

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D context not supported')

  // JPEG tidak punya alpha — isi bg putih dulu kalau ada transparansi
  if (mimeType === 'image/jpeg') {
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
  }

  if (filter && filter.trim()) {
    ctx.filter = filter
  }

  ctx.drawImage(img, 0, 0, width, height)

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('canvas.toBlob returned null'))),
      mimeType,
      quality
    )
  })

  return {
    blob,
    width,
    height,
    sizeKB: Math.round(blob.size / 1024),
    mimeType,
  }
}

function loadImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Gagal load gambar'))
    }
    img.src = url
  })
}

function scaleDown(w: number, h: number, maxDim: number) {
  if (w <= maxDim && h <= maxDim) return { width: w, height: h }
  const ratio = Math.min(maxDim / w, maxDim / h)
  return {
    width: Math.round(w * ratio),
    height: Math.round(h * ratio),
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}
