import { Subtitle } from '@/components/Subtitle'
import { useLanguage } from '@/context/LanguageContext'
import { sentences } from '@/utils/text'

type Props = {
  services: Service[]
}

type Service = {
  title: string
  description: string
}

export const Services = ({ services }: Props) => {
  const { t } = useLanguage()

  return (
    <section
      id='services'
      className='section relative overflow-hidden pb-40 lg:pb-56'
    >
      <Subtitle
        text={t.Subtitles.services}
        index={1}
        label={t.Navigation.sections.services}
      />
      <div className='mt-16 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center'>
        <span
          className='text-stroke hidden font-display text-[320px] font-semibold leading-none lg:block'
          aria-hidden
        >
          S
        </span>
        <ol className='grid gap-6 md:grid-cols-3'>
          {services.map((service, i) => {
            const [lead, ...rest] = sentences(service.description)
            return (
              <li key={service.title} className='card space-y-3'>
                <p className='kicker text-accent'>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className='display text-3xl'>
                  {service.title.replace(/\.$/, '')}
                </h3>
                <p className='font-medium leading-relaxed text-ink'>{lead}</p>
                {rest.length > 0 && (
                  <p className='body text-sm'>{rest.join(' ')}</p>
                )}
              </li>
            )
          })}
        </ol>
      </div>
      <span
        className='text-stroke pointer-events-none absolute bottom-6 left-4 select-none font-display text-[64px] font-semibold uppercase leading-none md:text-[120px] lg:text-[150px]'
        aria-hidden
      >
        cre8tive
      </span>
    </section>
  )
}
