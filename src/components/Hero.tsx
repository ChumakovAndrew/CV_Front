import { Download } from 'lucide-react'

export function Hero() {
  return (
    <section id="hero" tabIndex={-1} className="flex flex-wrap items-center justify-between gap-4 pt-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src="/profile-main.svg"
          alt=""
          width={80}
          height={80}
          className="size-14 shrink-0 rounded-full border border-line bg-panel object-cover sm:size-20"
        />
        <div>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Andrew Chumakov</h1>
          <p className="text-sm text-muted">@ChumakovAndrew</p>
          <p className="mt-1 text-sm text-muted">Frontend Developer</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <a href="#projects" className="cv-button">View Projects</a>
        <a href="#" className="cv-button"><Download size={16} aria-hidden="true" /> Download CV</a>
      </div>
    </section>
  )
}
