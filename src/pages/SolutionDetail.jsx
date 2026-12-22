import { Link, Navigate, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/animations/Reveal'
import { solutions } from '../data/solutions'

export default function SolutionDetail() {
  const { slug } = useParams()
  const solution = solutions.find((s) => s.id === slug)

  if (!solution) {
    return <Navigate to="/solutions" replace />
  }

  const others = solutions.filter((s) => s.id !== solution.id)

  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-forest">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(185,217,162,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(185,217,162,0.35) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 50% at 80% 10%, rgba(185,217,162,0.16), transparent 60%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.2em] text-mist/80">
              <Link to="/" className="transition-colors hover:text-mint">Home</Link>
              <span className="mx-2 text-mist/40">/</span>
              <Link to="/solutions" className="transition-colors hover:text-mint">Solutions</Link>
              <span className="mx-2 text-mist/40">/</span>
              <span className="text-mint">{solution.title}</span>
            </nav>
            <div className="mt-5 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-mint/30 bg-mint/10 text-mint">
                <solution.icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-ivory sm:text-5xl">
                {solution.title}
              </h1>
            </div>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist/85">
              {solution.shortDescription}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Full description */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 sm:px-6 lg:grid-cols-5 lg:px-8">
          <Reveal className="lg:col-span-3">
            <div className="overflow-hidden rounded-xl border border-line bg-white shadow-xl shadow-forest/10">
              <img
                src={solution.image}
                alt={`${solution.title} — Skyron Technologies`}
                className="aspect-[16/10] w-full object-cover"
                width={1200}
                height={750}
                fetchPriority="high"
              />
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-2">
            <h2 className="font-display text-2xl font-medium text-forest">Overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{solution.description}</p>
            <p className="mt-4 leading-relaxed text-muted">
              Our team designs, supplies, installs and commissions every system we deliver — fully
              integrated, tested and supported for the long term.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/contact" variant="primary" className="px-5 py-2.5">
                Discuss Your Requirements
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-forest/70"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Solutions
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other solutions */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-medium text-forest">Explore Other Solutions</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map((other, i) => (
              <Reveal
                key={other.id}
                delay={i * 100}
                className="group relative flex items-center gap-4 rounded-xl border border-line bg-ivory/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-mint/70 hover:bg-ivory hover:shadow-lg hover:shadow-forest/10"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-forest text-mint">
                  <other.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-forest">{other.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                    {other.shortDescription}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                  aria-hidden="true"
                />
                <Link to={`/solutions/${other.id}`} className="absolute inset-0" aria-label={`View ${other.title}`} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden bg-pine">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(24,61,43,0.55), transparent 65%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ivory">
              Ready to Discuss Your Project?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-mist/85">
              Tell us about your environment and we'll recommend the right technology solution.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="primary">
                Get in Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
