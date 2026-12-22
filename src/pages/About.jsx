import { Link } from 'react-router'
import {
  ArrowRight,
  Award,
  Blocks,
  CheckCircle2,
  Crosshair,
  Eye,
  Handshake,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
  Wrench,
} from 'lucide-react'
import Button from '../components/Button'
import ImageReveal from '../components/animations/ImageReveal'
import Reveal from '../components/animations/Reveal'
import StaggerContainer from '../components/animations/StaggerContainer'
import StaggerItem from '../components/animations/StaggerItem'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/services'

const heroImage =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80'
const expertiseImage =
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80'

const whyChoose = [
  {
    icon: Blocks,
    title: 'End-to-End Technology Integration',
    description:
      'One accountable partner from consulting and design through installation, commissioning and long-term support.',
  },
  {
    icon: Users,
    title: 'Experienced Technical Professionals',
    description:
      'A team of engineers and technicians with deep expertise across ELV, networking, security and automation.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative & Future-Ready Solutions',
    description:
      'Scalable, interoperable systems designed to evolve with your organization and the technology landscape.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality-Driven Project Execution',
    description:
      'Rigorous testing, commissioning and documentation standards on every project we deliver.',
  },
  {
    icon: Handshake,
    title: 'Customer-Focused Approach',
    description:
      'We listen first, then engineer systems that genuinely fit your environment and objectives.',
  },
  {
    icon: Wrench,
    title: 'Reliable After-Sales Support',
    description:
      'Our technical team remains available long after handover for maintenance, support and upgrades.',
  },
]

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We hold ourselves to the highest standards in engineering, execution and service.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We embrace emerging technologies and creative approaches to solve real problems.',
  },
  {
    icon: Award,
    title: 'Integrity',
    description: 'We build trust through transparency, reliability and doing what we say we will.',
  },
  {
    icon: HeartHandshake,
    title: 'Partnership',
    description: 'We succeed when our clients succeed — your goals are our goals.',
  },
]

export default function About() {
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
              <span className="text-mint">About Us</span>
            </nav>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-ivory sm:text-5xl">
              Engineering Intelligent Connections.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist/85">
              Delivering integrated solutions for smarter, safer and more connected environments.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company introduction */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Company"
              title="Who We Are"
              className="max-w-none items-start"
            />
            <Reveal delay={150}>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                <p>
                  Skyron Technologies LLC-SPC is a technology-driven ELV and IT systems integration company
                  committed to delivering innovative, reliable and future-ready technology solutions.
                </p>
                <p>
                  We specialize in the complete lifecycle of advanced Electronic Low Voltage (ELV),
                  IT infrastructure, networking and smart building technologies — from design and
                  supply through installation, integration, testing, commissioning and ongoing
                  maintenance.
                </p>
                <p>
                  Whether it's a corporate headquarters, a residential community, an industrial
                  facility or a smart building, our mission is to engineer intelligent connections
                  that create measurable value for the people who depend on them.
                </p>
              </div>
            </Reveal>
          </div>
          <ImageReveal>
            <div className="overflow-hidden rounded-xl border border-line bg-white shadow-xl shadow-forest/10">
              <img
                src={heroImage}
                alt="Modern office interior representing connected work environments"
                className="h-full w-full object-cover"
                width={1600}
                height={1000}
                loading="lazy"
              />
            </div>
          </ImageReveal>
        </div>
      </section>

      {/* Our expertise */}
      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ImageReveal className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-xl border border-line bg-white shadow-xl shadow-forest/10">
              <img
                src={expertiseImage}
                alt="Engineer working with technology systems"
                className="h-full w-full object-cover"
                width={1200}
                height={900}
                loading="lazy"
              />
            </div>
          </ImageReveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Capabilities"
              title="Our Expertise"
              subtitle="Integrated disciplines, one accountable partner."
              className="max-w-none items-start"
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {services.map((service, i) => (
                <Reveal as="li" key={service.id} delay={i * 60}>
                  <Link
                    to="/solutions"
                    className="group flex items-center gap-3 rounded-xl border border-line bg-ivory/85 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/70 hover:bg-ivory hover:shadow-lg hover:shadow-forest/10"
                  >
                    <service.icon
                      className="h-5 w-5 shrink-0 text-forest transition-colors group-hover:text-forest"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-charcoal">{service.title}</span>
                    <ArrowRight
                      className="ml-auto h-4 w-4 text-muted transition-all group-hover:translate-x-1 group-hover:text-forest"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal className="rounded-xl border border-line bg-white p-8 shadow-sm sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-forest text-mint">
              <Target className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-medium text-forest">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-muted">
              To deliver dependable, innovative and cost-effective technology integration solutions
              that create smarter, safer and more connected environments.
            </p>
          </Reveal>
          <Reveal delay={150} className="rounded-xl border border-line bg-white p-8 shadow-sm sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-mint text-forest">
              <Eye className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-medium text-forest">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-muted">
              To become a trusted international technology integration partner, recognized for
              engineering excellence, innovation and customer satisfaction.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our commitment */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Our Commitment"
                title="Technology That Creates Possibilities"
                className="max-w-none items-start"
              />
              <Reveal delay={150}>
                <div className="mt-6 space-y-4 leading-relaxed text-muted">
                  <p>
                    At Skyron Technologies LLC-SPC, we believe technology should do more than connect
                    systems — it should create possibilities.
                  </p>
                  <p>
                    We are committed to delivering excellence through innovation, technical
                    expertise and long-term partnerships. Every project we undertake is approached
                    with the same standard: engineered for performance, built for reliability and
                    designed for the future.
                  </p>
                </div>
                <ul className="mt-8 space-y-3">
                  {[
                    'End-to-end project accountability',
                    'Quality-driven execution and commissioning',
                    'Long-term partnership and support',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-charcoal">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-forest" strokeWidth={1.5} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <div className="grid grid-cols-2 gap-4">
                {values.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="rounded-xl border border-line bg-ivory/90 p-6 shadow-sm transition-colors duration-300 hover:border-mint/70"
                  >
                    <Icon className="h-6 w-6 text-forest" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="mt-4 font-display font-medium text-forest">{title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{description}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Skyron Difference"
            title="Why Choose Us"
            subtitle="The qualities that make us a trusted technology integration partner."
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

      {/* Contact CTA */}
      <section className="relative overflow-hidden bg-pine">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(24,61,43,0.55), transparent 60%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <Reveal>
            <Crosshair className="mx-auto h-10 w-10 text-mint" strokeWidth={1.25} aria-hidden="true" />
            <h2 className="mt-6 font-display text-3xl font-medium tracking-tight text-ivory sm:text-4xl">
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
              <Button to="/solutions" variant="secondary">
                Explore Our Solutions
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
