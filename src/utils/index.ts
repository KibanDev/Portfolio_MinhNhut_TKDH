export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ')

/** Resolve a /public path against the deployment base (supports sub-path hosting such as GitHub Pages). */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')

export const formatPhone = (phone: string) => phone.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3')

/** True on devices where decorative effects should be skipped. */
export const isLowPowerDevice = () => {
  if (typeof navigator === 'undefined') return false
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return (
    (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || nav.connection?.saveData === true
  )
}
