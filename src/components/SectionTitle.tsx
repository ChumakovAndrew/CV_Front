type SectionTitleProps = {
  title: string
  description?: string
}

export function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <header>
      <h2 className="mb-2 text-xl font-semibold tracking-tight">{title}</h2>
      {description && <p className="text-sm leading-relaxed text-muted">{description}</p>}
    </header>
  )
}
