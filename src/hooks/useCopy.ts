import { useCallback, useState } from 'react'
import { useToast } from '@/context/toast'
import { usePreferences } from '@/context/preferences'

export function useCopy() {
  const toast = useToast()
  const { t } = usePreferences()
  const [copied, setCopied] = useState<string | null>(null)

  const copy = useCallback(
    async (value: string, message: string) => {
      try {
        await navigator.clipboard.writeText(value)
        setCopied(value)
        toast(message)
        window.setTimeout(() => setCopied((c) => (c === value ? null : c)), 2000)
      } catch {
        toast(t.contact.copyFailed, 'info')
      }
    },
    [toast, t],
  )
  return { copy, copied }
}
