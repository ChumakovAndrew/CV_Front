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
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-link">
          {overline}
        </p>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-ink">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-base leading-relaxed text-muted">{description}</p>
      ) : null}
    </header>
  )
}
