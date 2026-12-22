import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Reveal from './animations/Reveal'

export default function SolutionCard({ solution, index = 0, delay = 0 }) {
  return (
    <Reveal
      delay={delay}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-ivory/90 shadow-sm transition-[border-color,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:border-mint/70 hover:bg-ivory hover:shadow-xl hover:shadow-forest/10"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={solution.image}
          alt={`${solution.title} — Skyron Technologies`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          width={1200}
          height={750}
          loading="lazy"
        />
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-md bg-pine/80 text-mint backdrop-blur">
          <solution.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="absolute right-4 top-4 rounded-md bg-pine/80 px-2.5 py-1 font-display text-[11px] font-medium tracking-[0.2em] text-mint backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-medium text-forest">{solution.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {solution.shortDescription}
        </p>
        <Link
          to={`/solutions/${solution.id}`}
          className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-forest transition-colors hover:text-forest/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          Read More
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </Reveal>
  )
}
