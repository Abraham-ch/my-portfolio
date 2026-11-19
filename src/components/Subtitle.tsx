type SubtitleProps = {
  text: string
  /** Section number and short name for the kicker: "02 · Projects" */
  index?: number
  label?: string
}

export const Subtitle = ({ text, index, label }: SubtitleProps) => (
  <header className='max-w-3xl'>
    {label && (
      <p className='kicker flex items-center gap-3'>
        <span className='h-px w-8 bg-fire' aria-hidden />
        {index !== undefined && `${String(index).padStart(2, '0')} · `}
        {label}
      </p>
    )}
    <h2 className='display mt-3 text-5xl md:text-6xl'>{text}</h2>
  </header>
)
