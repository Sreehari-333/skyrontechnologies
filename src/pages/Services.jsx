import { Link } from 'react-router'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { services } from '../data/services'

export default function Services() {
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
              <span className="text-cyan-400">Services</span>
            </nav>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Integrated Technology Solutions
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              From ELV systems and enterprise networking to smart buildings and system integration —
              we engineer, deliver and support the technology your environment depends on.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Service sections — alternating editorial layouts */}
      <div className="bg-white">
        {services.map((service, i) => {
          const flipped = i % 2 === 1
          return (
            <section
              key={service.id}
              id={service.id}
              className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-surface'}`}
            >
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
                <Reveal className={flipped ? 'lg:order-2' : ''}>
                  <div className="relative overflow-hidden rounded-lg shadow-xl">
                    <img
                      src={service.image}
                      alt={`${service.title} — Skyron Technologies`}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                      width={1200}
                      height={900}
                      loading="lazy"
                    />
                  </div>
                </Reveal>

                <Reveal delay={150} className={flipped ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-navy-950 text-cyan-400">
                      <service.icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="mt-5 text-3xl font-bold tracking-tight text-navy-950">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted">{service.description}</p>

                  <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-navy-900">
                        <CheckCircle2
                          className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-500"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Button to="/contact" variant="primary" className="mt-8 px-5 py-2.5">
                    Enquire About This Service
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Reveal>
              </div>
            </section>
          )
        })}
      </div>

      {/* Bottom CTA */}
      <section className="bg-navy-950">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Not Sure Where to Start?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
              Tell us about your project and our team will recommend the right combination of
              services for your environment.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="light">
                Get in Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/solutions" variant="secondary">
                Explore Solutions
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
