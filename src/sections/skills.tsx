import type { ComponentType } from 'react'

import * as Icons from '@/assets/svg/technologies'
import { Subtitle } from '@/components/Subtitle'
import { useLanguage } from '@/context/LanguageContext'

export const Skills = () => {
  const { t } = useLanguage()
  const Info = t.Skills
  const column1 = Info.slice(0, 3)
  const column2 = Info.slice(3, 7)
  const column3 = Info.slice(7, 9)
  const column4 = Info.slice(9, 11)
  const column5 = Info.slice(11, 13)

  return (
    <section id='skills' className='section'>
      <div className='mb-16'>
        <Subtitle
          text={t.Subtitles.skills}
          index={4}
          label={t.Navigation.sections.skills}
        />
      </div>
      <div className='flex flex-col md:flex-row gap-5'>
        <div className='flex-1 lg:max-w-sm space-y-5'>
          {column1.map((skill) => (
            <SkillContainer key={skill.title} {...skill} />
          ))}
        </div>
        <div className='flex-1 lg:max-w-xs space-y-5'>
          {column2.map((skill) => (
            <SkillContainer key={skill.title} {...skill} />
          ))}
        </div>
        <div className='hidden lg:flex lg:flex-1 lg:max-w-md lg:flex-col lg:space-y-5'>
          {column3.map((skill) => (
            <SkillContainer key={skill.title} {...skill} />
          ))}
          <div className='flex gap-x-5'>
            {column4.map((skill) => (
              <SkillContainer key={skill.title} {...skill} />
            ))}
          </div>
          {column5.map((skill) => (
            <SkillContainer key={skill.title} {...skill} />
          ))}
        </div>
      </div>
    </section>
  )
}

type SkillProp = {
  icons?: string[]
  title: string
  description: string
  skills?: string[]
}

export const SkillContainer = (props: SkillProp) => {
  const { title, description, skills, icons } = props

  return (
    <article className='card space-y-4'>
      <span className='flex justify-center'>
        {icons && (
          <div className='flex flex-wrap justify-center gap-2.5'>
            {icons.map((iconName) => {
              const IconComponent = Icons[
                iconName as keyof typeof Icons
              ] as ComponentType<{ className?: string }>
              return IconComponent ? (
                <div
                  key={iconName}
                  title={iconName}
                  className='flex size-16 items-center justify-center rounded-md border border-line bg-page'
                >
                  <IconComponent className='size-9' />
                </div>
              ) : null
            })}
          </div>
        )}
        {skills && (
          <div className='flex flex-wrap gap-2 mt-4 h-min'>
            {skills.map((skill) => (
              <span
                key={skill}
                className='rounded-sm border border-line bg-page px-3 py-1.5 text-sm text-ink'
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </span>
      <h3 className='display text-2xl'>{title}</h3>
      <p className='body text-sm'>{description}</p>
    </article>
  )
}
