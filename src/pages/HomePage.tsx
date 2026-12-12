import { usePreferences } from '@/context/preferences'
import { profile } from '@/data/profile'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { PageTransition } from '@/components/common/PageTransition'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Education } from '@/components/sections/Education'
import { GitHub } from '@/components/sections/GitHub'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  const { t, l } = usePreferences()
  useDocumentTitle(t.meta.homeTitle, l(profile.intro))
  return (
    <PageTransition>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <GitHub />
      <Contact />
    </PageTransition>
  )
}
