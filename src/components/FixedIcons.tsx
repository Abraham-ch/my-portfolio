import { Figma, Github, Linkedin } from '@/assets/svg/main'
import { CopyClipboard } from '@/components'

export const FixedIcons = () => {
  return (
    <section className='bg-page/70 border border-line backdrop-blur fixed z-1000 w-fit bottom-4 right-8 hidden sm:flex flex-col ml-2 gap-2 rounded-full p-2.5'>
      <a
        href='https://www.linkedin.com/in/abraham-chafloque-arias-049384220/'
        title='Linkedin'
        target='_blank'
        rel='noopener noreferrer'
      >
        <Linkedin className='h-auto w-9 text-ink transition hover:scale-110 hover:text-accent' />
      </a>
      <CopyClipboard />
      <a
        href='https://github.com/Abraham-ch'
        target='_blank'
        title='Github'
        rel='noopener noreferrer'
      >
        <Github className='h-auto w-9 text-ink transition hover:scale-110 hover:text-accent' />
      </a>
      <a
        href='https://www.figma.com/@abrahamch'
        target='_blank'
        title='Figma'
        rel='noopener noreferrer'
      >
        <Figma className='h-auto w-9 text-ink transition hover:scale-110 hover:text-accent' />
      </a>
    </section>
  )
}
