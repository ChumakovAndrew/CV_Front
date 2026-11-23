type SectionTitleProps = {
  title: string
  description?: string
}

export function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <header>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {description && <p className="mt-2 leading-relaxed text-muted">{description}</p>}
    </header>
  )
}
