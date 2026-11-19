import { type ReactNode, useEffect, useRef, useState } from 'react'

import { ChevronRight } from '@/assets/svg/main'
import { Subtitle } from '@/components'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/utils/cn'
import { sentences, stackList } from '@/utils/text'

type Project = {
  title: string
  description: string
  link: string
  stack?: string
  img?: string
}

const Experience = () => {
  const { t } = useLanguage()
  const Experiences: Project[] = t.Experiences
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const triggerRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = triggerRefs.current.indexOf(
            entry.target as HTMLDivElement,
          )
          if (index !== -1) setActiveIndex(index)
        })
      },
      { threshold: 0.5 },
    )
    triggerRefs.current.forEach((ref) => ref && observer.observe(ref))
    return () => observer.disconnect()
  }, [])

  const imageClass =
    'h-[600px] xl:h-[800px] rounded-md border border-line aspect-[16/12] object-cover transition-all duration-700 ease-out'
  const activeClass = (index: number) =>
    activeIndex === index
      ? 'opacity-100 translate-x-32 xl:translate-x-56 scale-100'
      : 'opacity-30 translate-x-48 xl:translate-x-72 scale-90'

  return (
    <section id='projects' className='section max-w-none pb-0 lg:pb-0'>
      <Subtitle
        text={t.Subtitles.projects}
        index={3}
        label={t.Navigation.sections.projects}
      />
      <div className='flex min-h-screen flex-col items-start justify-between gap-8 overflow-x-clip lg:flex-row'>
        <ol className='w-full space-y-2 self-start pt-8 lg:sticky lg:top-0 lg:w-[400px] lg:shrink-0 lg:pt-32'>
          {Experiences.map((experience, index) => (
            <li key={experience.title} className='overflow-hidden'>
              <h3
                className={cn(
                  'display flex items-baseline gap-3 py-1 text-2xl transition-colors duration-500 md:text-3xl',
                  activeIndex === index
                    ? 'text-accent'
                    : 'text-ink lg:text-muted',
                )}
              >
                <span className='font-sans text-xs font-medium tabular-nums'>
                  {String(index + 1).padStart(2, '0')}
                </span>
                {experience.title}
              </h3>
              {/* Mobile/Tablet: always open */}
              <div className='mb-10 mt-4 lg:hidden'>
                <ProjectDetails project={experience} />
                <ProjectMedia project={experience} className='mt-6 w-full' />
              </div>
              {/* Desktop: only the active project is open */}
              <div
                className={cn(
                  'hidden overflow-hidden transition-all duration-500 ease-in-out lg:block',
                  activeIndex === index
                    ? 'mb-6 mt-4 max-h-[40rem] opacity-100'
                    : 'mt-0 max-h-0 opacity-0',
                )}
              >
                <ProjectDetails project={experience} />
              </div>
            </li>
          ))}
        </ol>
        {/* Desktop only: scrolling images drive the active project */}
        <figure className='hidden flex-shrink-0 space-y-2 overflow-x-hidden py-4 lg:block'>
          {Experiences.map((experience, index) => (
            <div key={experience.title} className='relative'>
              <ProjectMedia
                project={experience}
                className={cn(imageClass, activeClass(index))}
              />
              <div
                ref={(el) => (triggerRefs.current[index] = el)}
                className='absolute left-0 top-1/2 h-2 w-full'
                aria-hidden='true'
              />
            </div>
          ))}
        </figure>
      </div>
    </section>
  )
}

// Lead sentence + the rest as a short list, instead of one long paragraph
const ProjectDetails = ({ project }: { project: Project }) => {
  const [lead, ...rest] = sentences(project.description)
  return (
    <div className='space-y-4'>
      <p className='font-medium leading-relaxed text-ink'>{lead}</p>
      {rest.length > 0 && (
        <ul className='list-accent text-sm'>
          {rest.map((sentence) => (
            <li key={sentence}>{sentence}</li>
          ))}
        </ul>
      )}
      {project.stack && (
        <ul className='flex flex-wrap gap-1.5' aria-label='Stack'>
          {stackList(project.stack).map((tech) => (
            <li key={tech} className='chip'>
              {tech}
            </li>
          ))}
        </ul>
      )}
      {project.link && (
        <a
          href={project.link}
          target='_blank'
          rel='noopener noreferrer'
          className='text-link'
        >
          Learn more <ChevronRight className='w-4' />
        </a>
      )}
    </div>
  )
}

const ProjectMedia = ({
  project,
  className,
}: {
  project: Project
  className?: string
}) => {
  let media: ReactNode
  if (project.img)
    media = <img src={project.img} alt={project.title} className={className} />
  else
    media = (
      <div
        className={cn(
          className,
          'display flex items-center justify-center bg-surface text-4xl text-accent',
        )}
      >
        {project.title}
      </div>
    )

  return project.link ? (
    <a
      href={project.link}
      target='_blank'
      rel='noopener noreferrer'
      aria-label={project.title}
      className='block'
    >
      {media}
    </a>
  ) : (
    media
  )
}

export { Experience }
