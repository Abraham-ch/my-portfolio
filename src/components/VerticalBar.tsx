type Props = {
  title: string[]
}

// Sticky side rail: a vertical hairline separates it from the content,
// matching the horizontal dividers between sections.
export const StickyVerticalBar = ({ title }: Props) => {
  return (
    <section className='sticky top-16 z-100 hidden h-screen-16 w-28 shrink-0 items-center justify-center self-start border-r border-line xl:flex'>
      <span className='flex -rotate-90 items-center gap-4 whitespace-nowrap'>
        <span className='kicker text-ink'>{title[0]}</span>
        <span className='h-px w-8 bg-fire' aria-hidden />
        <span className='kicker'>{title[1]}</span>
      </span>
    </section>
  )
}
