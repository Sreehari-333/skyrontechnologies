import { Link } from 'react-router'
import { ArrowRight, Construction, MapPin, Building2 } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/animations/Reveal'
import { projects } from '../data/projects'

export default function Projects() {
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
              <span className="text-mint">Projects</span>
            </nav>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-ivory sm:text-5xl">
              Our Projects
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist/85">
              Showcasing our commitment to delivering integrated technology solutions and
              innovative infrastructure.
            </p>
          </Reveal>
        </div>
      </section>

      {projects.length > 0 ? (
        /* Project showcase — populated from src/data/projects.js */
        <section className="bg-mist">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-20 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
            {projects.map((project, i) => (
              <Reveal
                key={project.id}
                delay={(i % 3) * 100}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-ivory/90 shadow-sm transition-[border-color,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:border-mint/70 hover:bg-ivory hover:shadow-xl hover:shadow-forest/10"
              >
                {project.images?.[0] && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.images[0]}
                      alt={`${project.name} — Skyron Technologies`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      width={1200}
                      height={750}
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-medium text-forest">{project.name}</h2>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-muted">
                    {project.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                        {project.location}
                      </span>
                    )}
                    {project.client && (
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                        {project.client}
                      </span>
                    )}
                  </div>
                  {project.overview && (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {project.overview}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ) : (
        /* Coming Soon */
        <section className="relative overflow-hidden bg-ivory">
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(24,61,43,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(24,61,43,0.35) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 55% 45% at 50% 0%, rgba(229,235,221,0.9), transparent 60%)',
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-28">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/50 bg-forest px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
                Coming Soon
              </span>
              <div className="mx-auto mt-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-mint/40 bg-forest text-mint shadow-xl shadow-forest/15">
                <Construction className="h-10 w-10" strokeWidth={1.25} aria-hidden="true" />
              </div>
              <h2 className="mt-8 font-display text-3xl font-medium tracking-tight text-forest sm:text-4xl">
                Projects Coming Soon
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
                We are preparing to showcase our completed projects. Stay tuned for updates.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Button to="/solutions" variant="primary">
                  Explore Our Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="outline">
                  Get in Touch
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  )
}
