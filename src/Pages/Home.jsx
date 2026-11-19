import { FixedIcons, StickyVerticalBar } from '@/components'
import { useLanguage } from '@/context/LanguageContext'
import { Experience } from '@/sections/experience'
import { InTouch } from '@/sections/in-touch'
import { Main } from '@/sections/main'
import { Services } from '@/sections/services'
import { Skills } from '@/sections/skills'
import { Work } from '@/sections/work'

export default function Home() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <main className='mx-auto'>
      <div className='flex'>
        <StickyVerticalBar title={t.About.title} />
        <div className='w-full min-w-0 overflow-x-clip'>
          <Main />
          <FixedIcons />
          <Services services={t.Services} />
          <Work />
          <Experience />
          <Skills />
          <InTouch />
        </div>
      </div>
      <footer className='mx-auto max-w-7xl border-t border-line px-4 py-8 text-sm text-muted sm:px-6 lg:px-8'>
        © {year} Abraham Ch. Some rights reserved and deserved.
      </footer>
    </main>
  )
}
