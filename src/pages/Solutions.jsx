import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { solutions } from '../data/solutions'

export default function Solutions() {
  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,201,232,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(0,201,232,0.35) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              <Link to="/" className="transition-colors hover:text-cyan-400">Home</Link>
              <span className="mx-2 text-slate-600">/</span>
              <span className="text-cyan-400">Solutions</span>
            </nav>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Technology Solutions for Every Environment
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              Every space has different demands. We bring integrated ELV, networking, security and
              automation technologies together to deliver environments that work smarter, safer and
              more efficiently.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Solution cards */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-20 sm:grid-cols-2 sm:px-6 lg:px-8">
          {solutions.map((solution, i) => (
            <Reveal
              key={solution.id}
              delay={(i % 2) * 120}
              className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-xl hover:shadow-navy-950/5"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={solution.image}
                  alt={`${solution.title} environment`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  width={1200}
                  height={675}
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-md bg-navy-950/90 text-cyan-400 backdrop-blur">
                  <solution.icon className="h-5.5 w-5.5" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-bold text-navy-950">{solution.title}</h2>
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-muted transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {solution.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {solution.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-navy-900">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      {cap}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-500"
                >
                  Discuss Your Requirements
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden bg-navy-950">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(0,201,232,0.25), transparent 45%), radial-gradient(circle at 80% 20%, rgba(22,139,255,0.25), transparent 40%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your Environment. Our Expertise.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
              Tell us about your space and we'll design the integrated technology solution that fits
              it best.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="light">
                Get in Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/services" variant="secondary">
                View All Services
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
