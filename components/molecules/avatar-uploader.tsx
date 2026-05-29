'use client'

import { useRef, useState, useTransition } from 'react'
import { Camera, Loader2 } from 'lucide-react'
import { uploadAvatar } from '@/app/actions/profile'

interface AvatarUploaderProps {
  currentAvatar?: string | null
  fullName: string
}

const MAX_SIZE = 2 * 1024 * 1024
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export function AvatarUploader({ currentAvatar, fullName }: AvatarUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [pending, startTransition] = useTransition()
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const initial = fullName.charAt(0).toUpperCase()

  function handlePick() {
    if (pending) return
    inputRef.current?.click()
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = '' // reset so same file can be picked again
    if (!file) return

    if (file.size > MAX_SIZE) {
      setError('Ukuran file maksimal 2 MB.')
      return
    }
    if (!ALLOWED.includes(file.type)) {
      setError('Format harus JPG, PNG, WEBP, atau GIF.')
      return
    }

    setError(null)
    const localUrl = URL.createObjectURL(file)
    setPreview(localUrl)

    const formData = new FormData()
    formData.append('avatar', file)

    startTransition(async () => {
      try {
        await uploadAvatar(formData)
      } finally {
        URL.revokeObjectURL(localUrl)
        setPreview(null)
      }
    })
  }

  const displayed = preview ?? currentAvatar

  return (
    <div className="mx-auto inline-flex flex-col items-center">
      <div className="relative inline-block">
        <div className="rounded-full bg-gradient-to-br from-brand via-brand-light to-accent p-1 shadow-brand">
          {displayed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={displayed}
              alt={fullName}
              className="h-24 w-24 rounded-full border-4 border-on-brand object-cover"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-on-brand bg-gradient-to-br from-brand to-brand-light text-3xl font-bold text-on-brand">
              {initial}
            </div>
          )}
          {pending && (
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-ink/50 backdrop-blur-sm">
              <Loader2 className="h-7 w-7 animate-spin text-on-brand" />
            </div>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="sr-only"
          onChange={handleChange}
          disabled={pending}
        />

        <button
          type="button"
          onClick={handlePick}
          disabled={pending}
          aria-label="Ubah foto profil"
          className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-on-brand text-brand shadow-md transition hover:scale-110 hover:bg-brand hover:text-on-brand disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Camera className="h-4 w-4" />
        </button>
      </div>

      {error && (
        <p className="mt-2 text-center text-xs text-danger">{error}</p>
      )}
    </div>
  )
}
