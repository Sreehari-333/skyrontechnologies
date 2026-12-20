import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Blocks,
  Crosshair,
  Eye,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SectionCard from '../components/SectionCard'
import { services } from '../data/services'

const heroImages = [
  {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
    alt: 'Modern intelligent building facade with integrated technology',
  },
  {
    src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1920&q=80',
    alt: 'Enterprise data center with server infrastructure',
  },
  {
    src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80',
    alt: 'Network connectivity and global technology infrastructure',
  },
  {
    src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1920&q=80',
    alt: 'Smart building automation and control systems',
  },
  {
    src: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1920&q=80',
    alt: 'Modern control room with centralized monitoring systems',
  },
]
const aboutImage =
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'

const whyChoose = [
  {
    icon: Blocks,
    title: 'End-to-End Technology Integration',
    description:
      'From consulting and design through supply, installation, commissioning and support — one accountable partner for your entire technology ecosystem.',
  },
  {
    icon: Users,
    title: 'Experienced Technical Professionals',
    description:
      'Certified engineers and technicians with deep expertise across ELV systems, networking, security and smart building technologies.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative & Future-Ready Solutions',
    description:
      'We design with tomorrow in mind — scalable, interoperable systems that evolve with your business and technology landscape.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality-Driven Project Execution',
    description:
      'Rigorous testing, commissioning and documentation standards ensure every system performs exactly as specified.',
  },
  {
    icon: Handshake,
    title: 'Customer-Focused Approach',
    description:
      'Your requirements drive our solutions. We listen first, then engineer systems that genuinely fit your environment.',
  },
  {
    icon: Wrench,
    title: 'Reliable After-Sales Support',
    description:
      'Long-term partnerships don\u2019t end at handover — our technical team remains available for maintenance and support.',
  },
]

const mission =
  'To deliver dependable, innovative and cost-effective technology integration solutions that create smarter, safer and more connected environments.'
const vision =
  'To become a trusted international technology integration partner, recognized for engineering excellence, innovation and customer satisfaction.'

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    // Pause when tab is hidden
    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearInterval(interval)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  const goToSlide = (index) => {
    if (index !== currentImageIndex) {
      setCurrentImageIndex(index)
    }
  }

  return (
    <>
      {/* 1. Hero */}
      <section className="relative min-h-screen overflow-hidden bg-navy-950">
        {/* Background slideshow */}
        <div className="absolute inset-0" aria-hidden="true">
          {heroImages.map((image, index) => (
            <div
              key={image.src}
              className={`absolute inset-0 animate-hero-crossfade ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              } transition-opacity duration-[1500ms] ease-in-out`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full animate-hero-zoom object-cover"
                style={{ objectPosition: 'center' }}
                fetchPriority={index === 0 ? 'high' : 'auto'}
              />
            </div>
          ))}
          {/* Dark navy overlay */}
          <div className="absolute inset-0 bg-navy-950/60" />
          {/* Subtle blue gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-navy-950/40 to-navy-950/60" />
        </div>

        {/* Animated background effects */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Glowing gradients */}
          <div className="absolute -top-1/2 -left-1/2 h-full w-full animate-glow-drift bg-gradient-to-br from-brand-500/20 via-cyan-400/10 to-transparent blur-3xl" />
          <div className="absolute -bottom-1/2 -right-1/2 h-full w-full animate-glow-drift bg-gradient-to-tl from-cyan-400/15 via-brand-500/10 to-transparent blur-3xl" style={{ animationDelay: '-10s' }} />
          <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-ambient-glow rounded-full bg-brand-500/10 blur-3xl" />

          {/* Floating particles */}
          <div className="absolute top-1/4 left-1/4 h-2 w-2 animate-particle-float rounded-full bg-cyan-400/60 blur-sm" style={{ animationDelay: '-3s' }} />
          <div className="absolute top-1/3 right-1/3 h-1.5 w-1.5 animate-particle-float rounded-full bg-brand-400/50 blur-sm" style={{ animationDelay: '-7s' }} />
          <div className="absolute bottom-1/4 left-1/3 h-2 w-2 animate-particle-float rounded-full bg-cyan-300/40 blur-sm" style={{ animationDelay: '-11s' }} />
          <div className="absolute top-2/3 right-1/4 h-1 w-1 animate-particle-float rounded-full bg-brand-500/60 blur-sm" style={{ animationDelay: '-5s' }} />

          {/* Network lines */}
          <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00C9E8" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#168BFF" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path
              d="M 20% 30% Q 40% 20% 60% 35% T 80% 25%"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              fill="none"
              className="animate-network-line"
              strokeDasharray="4 4"
            />
            <path
              d="M 15% 70% Q 35% 60% 55% 75% T 85% 65%"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              fill="none"
              className="animate-network-line"
              style={{ animationDelay: '-4s' }}
              strokeDasharray="4 4"
            />
            <path
              d="M 25% 50% Q 45% 40% 65% 55% T 90% 45%"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              fill="none"
              className="animate-network-line"
              style={{ animationDelay: '-6s' }}
              strokeDasharray="4 4"
            />
          </svg>
        </div>

        {/* Existing grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,201,232,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(0,201,232,0.35) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400 ring-1 ring-white/15">
                ELV &amp; IT Systems Integration
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Beyond Technology.
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-brand-400 bg-clip-text text-transparent">
                  Beyond Expectations.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Engineering intelligent connections and delivering integrated technology solutions
                for smarter, safer and more connected environments.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-8 flex flex-wrap gap-4">
              <Button to="/solutions" variant="light">
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </Reveal>
          </div>

          {/* Slide indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {heroImages.map((image, index) => (
              <button
                key={image.src}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? 'w-8 bg-cyan-400'
                    : 'w-2 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. About preview */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="overflow-hidden rounded-lg shadow-xl">
                <img
                  src={aboutImage}
                  alt="Electronic circuit board representing integrated technology"
                  className="h-full w-full object-cover"
                  width={1200}
                  height={900}
                  loading="lazy"
                />
              </div>
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-md bg-cyan-400/20 ring-1 ring-cyan-400/40" aria-hidden="true" />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="Connecting Technology. Creating Possibilities."
              className="max-w-none items-start"
            />
            <Reveal delay={150}>
              <p className="mt-5 leading-relaxed text-muted">
                Skyron Technologies LLC-SPC is a technology-driven ELV and IT systems integration company.
                We design, supply, install, integrate, test, commission and maintain advanced
                low-voltage, networking and smart building technologies — delivering dependable,
                innovative and future-ready solutions for every environment we serve.
              </p>
              <Button to="/about" variant="outline" className="mt-7">
                Read More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Services overview */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Expertise"
            subtitle="Integrated technology solutions designed to connect, protect and empower modern environments."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <SectionCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.shortDescription}
                href="/services"
                linkLabel="Explore More"
                delay={(i % 3) * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why choose us */}
      <section className="bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Why Skyron"
            title="Why Partner With Skyron Technologies LLC-SPC?"
            subtitle="We don't just install technology — we engineer connections that create measurable value for your organization."
          />
          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={(i % 3) * 100} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white/5 ring-1 ring-white/10">
                  <Icon className="h-5.5 w-5.5 text-cyan-400" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-white">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Mission & Vision */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal className="rounded-lg border border-slate-200 bg-white p-8 sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-navy-950 text-cyan-400">
              <Crosshair className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-bold text-navy-950">Our Mission</h3>
            <p className="mt-3 leading-relaxed text-muted">{mission}</p>
          </Reveal>
          <Reveal delay={150} className="rounded-lg border border-slate-200 bg-white p-8 sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-brand-500 text-white">
              <Eye className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-bold text-navy-950">Our Vision</h3>
            <p className="mt-3 leading-relaxed text-muted">{vision}</p>
          </Reveal>
        </div>
      </section>

      {/* 6. Final CTA */}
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
              Let's Build Smarter Connections.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
              Have a technology project in mind? Let's discuss how Skyron Technologies LLC-SPC can help.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="light">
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
