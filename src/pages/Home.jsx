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
import { motion, useReducedMotion } from 'motion/react'
import Button from '../components/Button'
import FadeIn from '../components/animations/FadeIn'
import ImageReveal from '../components/animations/ImageReveal'
import Reveal from '../components/animations/Reveal'
import StaggerContainer from '../components/animations/StaggerContainer'
import StaggerItem from '../components/animations/StaggerItem'
import SectionHeading from '../components/SectionHeading'
import SectionCard from '../components/SectionCard'
import { services } from '../data/services'
import { easing } from '../animations/variants'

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
      'Long-term partnerships don’t end at handover — our technical team remains available for maintenance and support.',
  },
]

const mission =
  'To deliver dependable, innovative and cost-effective technology integration solutions that create smarter, safer and more connected environments.'
const vision =
  'To become a trusted international technology integration partner, recognized for engineering excellence, innovation and customer satisfaction.'

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 6000)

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
  }, [reduceMotion])

  const goToSlide = (index) => {
    if (index !== currentImageIndex) {
      setCurrentImageIndex(index)
    }
  }

  return (
    <>
      {/* 1. Hero */}
      <section className="relative min-h-screen overflow-hidden bg-pine">
        {/* Background slideshow */}
        <div className="absolute inset-0" aria-hidden="true">
          {heroImages.map((image, index) => {
            const active = index === currentImageIndex
            return (
              <motion.div
                key={image.src}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
                animate={
                  reduceMotion
                    ? { opacity: active ? 1 : 0 }
                    : { opacity: active ? 1 : 0, scale: active ? 1 : 1.04 }
                }
                transition={{ duration: 1.1, ease: easing }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: 'center' }}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                />
              </motion.div>
            )
          })}
          {/* Deep pine overlay */}
          <div className="absolute inset-0 bg-pine/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-pine via-pine/70 to-forest/30" />
          {/* Ambient forest glow */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 70% 55% at 30% 45%, rgba(183,217,162,0.14), transparent 65%), radial-gradient(ellipse 50% 40% at 85% 20%, rgba(24,61,43,0.35), transparent 60%)',
            }}
          />
          {/* Fine grid */}
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(185,217,162,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(185,217,162,0.35) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <FadeIn delay={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-mint">
                ELV &amp; IT Systems Integration
              </span>
            </FadeIn>
            <FadeIn delay={120} className="mt-6">
              <h1 className="font-display text-5xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
                Beyond Technology.
                <br />
                <span className="text-mint">Beyond Expectations.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={240} className="mt-6 max-w-xl">
              <p className="text-lg leading-relaxed text-mist/85">
                Engineering intelligent connections and delivering integrated technology solutions
                for smarter, safer and more connected environments.
              </p>
            </FadeIn>
            <FadeIn delay={360} className="mt-9 flex flex-wrap gap-4">
              <Button to="/solutions" variant="primary">
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </FadeIn>
          </div>

          {/* Slide indicators */}
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
            {heroImages.map((image, index) => (
              <button
                key={image.src}
                onClick={() => goToSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? 'w-8 bg-mint'
                    : 'w-2 bg-ivory/30 hover:bg-ivory/60'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. About preview */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ImageReveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="overflow-hidden rounded-xl border border-line bg-white shadow-xl shadow-forest/10">
                <img
                  src={aboutImage}
                  alt="Electronic circuit board representing integrated technology"
                  className="h-full w-full object-cover"
                  width={1200}
                  height={900}
                  loading="lazy"
                />
              </div>
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-md border border-mint/50 bg-mist" aria-hidden="true" />
            </div>
          </ImageReveal>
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

      {/* 3. Expertise overview */}
      <section className="bg-mist">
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
                href="/solutions"
                linkLabel="Explore More"
                delay={(i % 3) * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why choose us */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Skyron"
            title="Why Partner With Skyron Technologies LLC-SPC?"
            subtitle="We don't just install technology — we engineer connections that create measurable value for your organization."
          />
          <StaggerContainer className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-mint/40 bg-forest text-mint">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-medium text-forest">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. Mission & Vision */}
      <section className="bg-forest">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal className="rounded-xl border border-mint/20 bg-ivory/10 p-8 shadow-sm backdrop-blur-sm sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-mint text-forest">
              <Crosshair className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-medium text-ivory">Our Mission</h3>
            <p className="mt-3 leading-relaxed text-mist/85">{mission}</p>
          </Reveal>
          <Reveal delay={150} className="rounded-xl border border-mint/20 bg-ivory/10 p-8 shadow-sm backdrop-blur-sm sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-mint text-forest">
              <Eye className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-medium text-ivory">Our Vision</h3>
            <p className="mt-3 leading-relaxed text-mist/85">{vision}</p>
          </Reveal>
        </div>
      </section>

      {/* 6. Final CTA */}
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
              Let's Build Smarter Connections.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-mist/85">
              Have a technology project in mind? Let's discuss how Skyron Technologies LLC-SPC can help.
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
