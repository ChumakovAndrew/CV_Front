type SectionTitleProps = {
  overline?: string
  title: string
  description?: string
  centered?: boolean
}

export function SectionTitle({
  overline,
  title,
  description,
  centered = false,
}: SectionTitleProps) {
  return (
    <header className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {overline ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-violet-300/80">
          {overline}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400">{description}</p>
      ) : null}
    </header>
  )
}
