import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] disabled:opacity-50 cursor-pointer select-none'
const variants: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-[color-mix(in_srgb,var(--c-primary)_88%,white)]',
  secondary: 'border border-line bg-card/60 text-fg hover:border-accent/60 hover:text-accent',
  ghost: 'text-muted hover:text-fg hover:bg-bg-2',
}
const sizes: Record<Size, string> = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-5 text-[0.95rem]' }

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md', className?: string) =>
  cn(base, variants[variant], sizes[size], className)

type Common = { variant?: Variant; size?: Size; children: ReactNode; className?: string }

export function Button({
  variant,
  size,
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={buttonClass(variant, size, className)} {...rest} />
}

/** Internal links use the router; external ones open in a new tab safely. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  external,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean }) {
  const cls = buttonClass(variant, size, className)
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest} />
  if (href.startsWith('/') && !href.startsWith('//')) return <Link to={href} className={cls} {...rest} />
  return <a href={href} className={cls} {...rest} />
}
