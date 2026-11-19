import { useEffect, useState } from 'react'

import { cn } from '@/utils/cn'

import { useLanguage } from '../context/LanguageContext'

const NavigationMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setIsOpen(false)
    }
  }

  const menuItems = [
    { id: 'about-me', label: t.Navigation.sections.main },
    { id: 'services', label: t.Navigation.sections.services },
    { id: 'work', label: t.Navigation.sections.work },
    { id: 'projects', label: t.Navigation.sections.projects },
    { id: 'skills', label: t.Navigation.sections.skills },
    { id: 'contact', label: t.Navigation.sections.contact },
  ]

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='z-50 hidden items-center space-x-4 text-ink sm:flex'
        aria-label='Toggle menu'
      >
        <p className='text-sm'>{t.Navigation.menu}</p>
        <div className='w-6 h-6 flex flex-col justify-center items-center gap-1'>
          <span
            className={cn(
              'block h-0.5 w-6 bg-current transition-transform duration-300',
              isOpen ? 'rotate-45 translate-y-1.5' : '',
            )}
          />
          <span
            className={cn(
              'block h-0.5 w-6 bg-current transition-opacity duration-300',
              isOpen ? 'opacity-0' : 'opacity-100',
            )}
          />
          <span
            className={cn(
              'block h-0.5 w-6 bg-current transition-transform duration-300',
              isOpen ? '-rotate-45 -translate-y-1.5' : '',
            )}
          />
        </div>
      </button>

      <div
        className={cn(
          'fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-500',
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none',
        )}
        onClick={() => setIsOpen(false)}
      >
        <nav
          className={cn(
            'fixed right-0 top-0 h-full w-full sm:w-96 border-l border-line bg-page flex flex-col items-start justify-center gap-6 px-12 transition-transform duration-500',
            isOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          {menuItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={cn(
                'font-display text-5xl font-semibold text-ink transition-all duration-300 hover:text-accent flex items-baseline gap-3',
                isOpen
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-20 opacity-0',
              )}
              style={{
                transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
              }}
            >
              <span className='font-sans text-xs font-medium text-muted tabular-nums'>
                {String(index).padStart(2, '0')}
              </span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  )
}

export { NavigationMenu }
