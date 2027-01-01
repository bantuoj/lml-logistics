const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2'

const variants = {
  primary: 'bg-orange text-ink hover:bg-orange-deep',
  dark: 'bg-ink text-paper hover:bg-ink/85',
  outlineLight: 'border border-paper/40 text-paper hover:border-paper hover:bg-paper/10',
  outlineDark: 'border border-ink text-ink hover:bg-ink hover:text-paper',
}

export function ButtonLink({ variant = 'primary', className = '', children, ...props }) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  )
}

export function Eyebrow({ children, tone = 'dark' }) {
  return (
    <p
      className={`flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.2em] ${
        tone === 'light' ? 'text-orange' : 'text-orange-deep'
      }`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  )
}

export function SectionHeading({ eyebrow, title, intro, tone = 'dark', align = 'left' }) {
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${align === 'center' ? 'mx-auto items-center text-center' : ''}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={`font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-5xl ${
          tone === 'light' ? 'text-paper' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-base text-pretty md:text-lg ${tone === 'light' ? 'text-paper/70' : 'text-steel'}`}>{intro}</p>
      )}
    </div>
  )
}

export function Wordmark({ tone = 'light' }) {
  return (
    <span className="flex items-center gap-2 font-display font-extrabold tracking-tight">
      <span className="rounded-sm bg-orange px-1.5 py-0.5 text-sm leading-none text-ink">LML</span>
      <span className={`text-base ${tone === 'light' ? 'text-paper' : 'text-ink'}`}>LOGISTICS</span>
    </span>
  )
}
