import { cn } from '@/utils/cn'

import { type Language, useLanguage } from '../context/LanguageContext'
import { NavigationMenu } from './NavigationMenu'
import { ToogleButton } from './ToggleButton'

export const Header = () => {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = (lang: Language) => {
    setLanguage(lang)
  }

  return (
    <nav className='fixed z-40 mx-auto hidden w-full max-w-full justify-between border-b border-line bg-page/80 px-8 backdrop-blur sm:flex'>
      <ToogleButton />
      <div className='hidden sm:flex h-16 items-center justify-between gap-4'>
        <span className='flex items-center gap-x-2 pr-4 text-sm text-ink'>
          <button
            onClick={() => toggleLanguage('en')}
            className={cn(
              'transition-opacity',
              language === 'en' ? 'opacity-100 font-semibold' : 'opacity-50',
            )}
          >
            EN
          </button>
          <div
            className={cn(
              'w-2 h-2 rounded-full transition-colors duration-300',
              language === 'en' ? 'bg-fire' : 'bg-accent',
            )}
          />
          <button
            onClick={() => toggleLanguage('es')}
            className={cn(
              'transition-opacity',
              language === 'es' ? 'opacity-100 font-semibold' : 'opacity-50',
            )}
          >
            ES
          </button>
        </span>
        <NavigationMenu />
      </div>
    </nav>
  )
}
