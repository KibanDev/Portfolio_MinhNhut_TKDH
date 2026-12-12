import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import type { ReactNode } from 'react'
import { usePreferences } from '@/context/preferences'
import { profile } from '@/data/profile'
import { useCopy } from '@/hooks/useCopy'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { GithubIcon } from '@/components/ui/GithubIcon'
import { CvButton } from '@/components/common/CvButton'
import { formatPhone } from '@/utils'

function Row({
  icon,
  label,
  value,
  href,
  action,
}: {
  icon: ReactNode
  label: string
  value: string
  href?: string
  action?: ReactNode
}) {
  return (
    <li className="flex items-center gap-4 border-b border-line py-4 last:border-0">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-bg-2 text-accent">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[11px] text-muted uppercase">{label}</p>
        {href ? (
          <a
            href={href}
            className="block truncate text-fg transition-colors hover:text-accent"
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {value}
          </a>
        ) : (
          <p className="truncate text-fg">{value}</p>
        )}
      </div>
      {action}
    </li>
  )
}

function CopyAction({ value, message, label }: { value: string; message: string; label: string }) {
  const { t } = usePreferences()
  const { copy, copied } = useCopy()
  const done = copied === value
  return (
    <button
      type="button"
      onClick={() => copy(value, message)}
      aria-label={`${t.contact.copy} ${label}`}
      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 font-mono text-xs text-muted transition-colors hover:border-accent/60 hover:text-fg"
    >
      {done ? (
        <Check className="size-3.5 text-highlight" aria-hidden />
      ) : (
        <Copy className="size-3.5" aria-hidden />
      )}
      <span className="hidden sm:inline">{done ? t.contact.copied : t.contact.copy}</span>
    </button>
  )
}

export function Contact() {
  const { t, l } = usePreferences()
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-line py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(60%_60%_at_20%_40%,black,transparent)]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-20 h-[400px] w-[600px] rounded-full bg-primary/15 blur-[120px]"
      />
      <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            index="06"
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            lead={t.contact.lead}
          />
          <Reveal className="flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${profile.email}`}>
              <Send className="size-4" aria-hidden />
              {t.contact.sendEmail}
            </ButtonLink>
            <CvButton />
            <ButtonLink href={profile.github.url} external variant="secondary">
              <GithubIcon className="size-4" />
              {t.contact.openGithub}
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:pt-6">
          <div className="card p-2 px-5 sm:px-6">
            <p className="border-b border-line py-4 font-display text-lg font-semibold">{l(profile.name)}</p>
            <ul>
              <Row
                icon={<Mail className="size-4" aria-hidden />}
                label={t.contact.email}
                value={profile.email}
                href={`mailto:${profile.email}`}
                action={
                  <CopyAction value={profile.email} message={t.contact.copiedEmail} label={t.contact.email} />
                }
              />
              <Row
                icon={<Phone className="size-4" aria-hidden />}
                label={t.contact.phone}
                value={formatPhone(profile.phone)}
                href={`tel:${profile.phoneIntl}`}
                action={
                  <CopyAction value={profile.phone} message={t.contact.copiedPhone} label={t.contact.phone} />
                }
              />
              <Row
                icon={<MapPin className="size-4" aria-hidden />}
                label={t.contact.location}
                value={l(profile.location)}
              />
              <Row
                icon={<GithubIcon className="size-4" />}
                label={t.contact.github}
                value={`github.com/${profile.github.username}`}
                href={profile.github.url}
              />
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
