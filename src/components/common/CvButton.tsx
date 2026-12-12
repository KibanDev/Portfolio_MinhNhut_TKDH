import { Download } from 'lucide-react'
import { profile } from '@/data/profile'
import { usePreferences } from '@/context/preferences'
import { useToast } from '@/context/toast'
import { asset } from '@/utils'
import { buttonClass } from '@/components/ui/Button'

/** Downloads the CV when one is configured; otherwise explains it's coming instead of linking to a 404. */
export function CvButton({
  variant = 'secondary',
  size = 'md',
  className,
}: {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md'
  className?: string
}) {
  const { t } = usePreferences()
  const toast = useToast()
  const cls = buttonClass(variant, size, className)
  const content = (
    <>
      <Download className="size-4" aria-hidden />
      {t.nav.downloadCv}
    </>
  )
  if (profile.cv.available)
    return (
      <a href={asset(profile.cv.url)} download={profile.cv.fileName} className={cls}>
        {content}
      </a>
    )
  return (
    <button type="button" className={cls} onClick={() => toast(t.cv.unavailable, 'info')}>
      {content}
    </button>
  )
}
