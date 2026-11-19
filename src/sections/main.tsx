import { Avatar } from '@/assets/img'
import Name from '@/assets/svg/name.svg?react'
import { useLanguage } from '@/context/LanguageContext'
import { sentences } from '@/utils/text'

const Main = () => {
  const { t } = useLanguage()
  const About = t.About
  const [lead, ...rest] = sentences(About.description)

  return (
    <section
      id='about-me'
      className='mx-auto flex max-w-7xl flex-col-reverse items-center justify-around gap-8 px-4 pb-16 pt-10 sm:h-screen-16 sm:flex-row sm:pt-0 sm:px-6 lg:px-8'
    >
      <div className='max-w-2xl space-y-6'>
        <p className='kicker flex items-center gap-3'>
          <span className='h-px w-8 bg-fire' aria-hidden />
          {About.title.join(' · ')}
        </p>
        <h1>
          <Name className='max-w-xs fill-ink stroke-ink dark:fill-fire dark:stroke-fire' />
        </h1>
        <p className='lead xl:text-xl'>{lead}</p>
        {rest.length > 0 && <p className='body'>{rest.join(' ')}</p>}
      </div>

      <img
        className='aspect-square h-auto w-2/3 rounded-full border border-line object-cover p-1.5 sm:h-72 sm:w-auto'
        src={Avatar}
        alt='Abraham Chafloque Arias'
        title='Abraham Chafloque'
      />
    </section>
  )
}

export { Main }
