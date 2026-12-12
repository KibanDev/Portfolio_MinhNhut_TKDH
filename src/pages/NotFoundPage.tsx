import { usePreferences } from '@/context/preferences'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { ButtonLink } from '@/components/ui/Button'
import { PageTransition } from '@/components/common/PageTransition'

export default function NotFoundPage({ title }: { title?: string }) {
  const { t } = usePreferences()
  useDocumentTitle(`404 — ${title ?? t.notFound.title} · KibanDev`)
  return (
    <PageTransition>
      <section className="bg-grid grid min-h-[80svh] place-items-center px-5 pt-24 text-center">
        <div>
          <p className="frame-corners mx-auto mb-6 inline-block px-5 py-3 font-mono text-5xl font-semibold text-accent">
            404
          </p>
          <h1 className="text-3xl font-semibold">{title ?? t.notFound.title}</h1>
          <p className="mt-3 text-muted">{t.notFound.body}</p>
          <ButtonLink href="/" className="mt-8">
            {t.notFound.home}
          </ButtonLink>
        </div>
      </section>
    </PageTransition>
  )
}
