import { aboutHighlights, metadata } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function About() {
  return (
    <section id="about" tabIndex={-1} className="space-y-3">
      <SectionTitle title="Info" />
      <div className="space-y-3 text-sm">
        <p>I build clean, responsive interfaces with React and modern frontend tools.</p>
        <ul className="list-disc space-y-2 pl-5 text-muted">
          {aboutHighlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <dl className="grid grid-cols-2 gap-3 border-t border-line pt-3 lg:grid-cols-1">
          {[...metadata, { title: 'English', value: 'Pre-Intermediate' }].map(({ title, value }) => (
            <div key={title}>
              <dt className="text-sm text-muted">{title}</dt>
              <dd className="mt-1 text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
