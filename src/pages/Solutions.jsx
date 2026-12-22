import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/animations/Reveal'
import SectionHeading from '../components/SectionHeading'
import SolutionCard from '../components/SolutionCard'
import { solutions } from '../data/solutions'

export default function Solutions() {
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
              <span className="text-mint">Solutions</span>
            </nav>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-ivory sm:text-5xl">
              Technology Solutions for Every Environment
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist/85">
              Every space has different demands. We bring integrated ELV, networking, security and
              automation technologies together to deliver environments that work smarter, safer and
              more efficiently.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Solution cards */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Our Solutions"
            subtitle="Focused technologies, engineered to work together across your environment."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, i) => (
              <div
                key={solution.id}
                id={solution.id}
                className="h-full scroll-mt-24"
              >
                <SolutionCard solution={solution} index={i} delay={(i % 3) * 100} />
              </div>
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
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ivory sm:text-4xl">
              Your Environment. Our Expertise.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-mist/85">
              Tell us about your space and we'll design the integrated technology solution that fits
              it best.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="primary">
                Get in Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/projects" variant="secondary">
                View Our Projects
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
