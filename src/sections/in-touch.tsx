import { FormComponent } from '../components/FormComponent'
import { useLanguage } from '../context/LanguageContext'

const iconPaths = {
  lightning: 'M13 10V3L4 14h7v7l9-11h-7z',
  check: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  adjustments:
    'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
}

const InTouch = () => {
  const { t } = useLanguage()
  const content = t.InTouch

  return (
    <section id='contact' className='section'>
      <div className='grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20'>
        <div className='space-y-8'>
          <p className='kicker flex items-center gap-3'>
            <span className='h-px w-8 bg-fire' aria-hidden />
            05 · {t.Navigation.sections.contact}
          </p>
          <h2 className='display text-6xl md:text-7xl lg:text-8xl'>
            {content.title}{' '}
            <span className='block text-accent'>{content.titleHighlight}</span>
          </h2>
          <p className='body text-lg'>{content.description}</p>
          <ul className='space-y-3'>
            {content.features.map((feature) => (
              <li key={feature.title} className='flex items-center gap-3'>
                <span className='flex size-10 flex-shrink-0 items-center justify-center rounded-md border border-line bg-surface text-accent'>
                  <svg
                    className='size-5'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    aria-hidden
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='2'
                      d={iconPaths[feature.icon as keyof typeof iconPaths]}
                    />
                  </svg>
                </span>
                <span className='font-medium'>{feature.title}</span>
              </li>
            ))}
          </ul>
        </div>
        <FormComponent />
      </div>
    </section>
  )
}

export { InTouch }
