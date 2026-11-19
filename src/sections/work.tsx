import { useRef } from 'react'

import { motion, useScroll } from 'framer-motion'

import { Subtitle } from '@/components'
import { useLanguage } from '@/context/LanguageContext'
import { leadIn } from '@/utils/text'

const Work = () => {
  const { t } = useLanguage()
  const timelineRef = useRef<HTMLOListElement>(null)
  // 0 → 1 as the timeline passes through the middle of the viewport
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start center', 'end center'],
  })

  return (
    <section id='work' className='section'>
      <Subtitle
        text={t.Subtitles.work}
        index={2}
        label={t.Navigation.sections.work}
      />
      <ol ref={timelineRef} className='relative mt-16 max-w-3xl'>
        {/* Timeline track */}
        <span
          aria-hidden='true'
          className='absolute bottom-0 left-[7px] top-2 w-0.5 rounded-full bg-line'
        />
        {/* Fill that follows the scroll */}
        <motion.span
          aria-hidden='true'
          style={{ scaleY: scrollYProgress }}
          className='absolute bottom-0 left-[7px] top-2 w-0.5 origin-top rounded-full bg-fire'
        />
        {t.WorkExperience.map((job) => (
          <li
            key={job.company + job.period}
            className='relative pb-16 pl-10 last:pb-0'
          >
            {/* Dot lights up once it crosses the middle of the viewport */}
            <motion.span
              aria-hidden='true'
              initial={{
                backgroundColor: 'rgb(141, 156, 161)',
                boxShadow: '0 0 0 0 rgba(234, 179, 8, 0)',
              }}
              whileInView={{
                backgroundColor: 'rgb(234, 179, 8)',
                boxShadow: '0 0 16px 4px rgba(234, 179, 8, 0.5)',
              }}
              viewport={{ margin: '0px 0px -50% 0px' }}
              transition={{ duration: 0.4 }}
              className='absolute left-0 top-1 size-4 rounded-full'
            />
            <p className='kicker'>{job.period}</p>
            <h3 className='display mt-2 text-3xl md:text-4xl'>
              {job.role} <span className='text-muted'>·</span>{' '}
              <span className='text-accent'>{job.company}</span>
            </h3>
            <ul className='list-accent mt-5'>
              {job.highlights.map((highlight) => {
                const [label, text] = leadIn(highlight)
                return (
                  <li key={highlight}>
                    {label && <strong>{label}: </strong>}
                    {text}
                  </li>
                )
              })}
            </ul>
            {job.stack.length > 0 && (
              <ul className='mt-5 flex flex-wrap gap-1.5' aria-label='Stack'>
                {job.stack.map((tech) => (
                  <li key={tech} className='chip'>
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

export { Work }
