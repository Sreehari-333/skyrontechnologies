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
import Reveal from '../components/Reveal'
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
              <span className="text-cyan-400">About Us</span>
            </nav>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Engineering Intelligent Connections.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              Delivering integrated solutions for smarter, safer and more connected environments.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company introduction */}
      <section className="bg-white">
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
          <Reveal delay={200}>
            <div className="overflow-hidden rounded-lg shadow-xl">
              <img
                src={heroImage}
                alt="Modern office interior representing connected work environments"
                className="h-full w-full object-cover"
                width={1600}
                height={1000}
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our expertise */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-lg shadow-xl">
              <img
                src={expertiseImage}
                alt="Engineer working with technology systems"
                className="h-full w-full object-cover"
                width={1200}
                height={900}
                loading="lazy"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Capabilities"
              title="Our Expertise"
              subtitle="Six integrated disciplines, one accountable partner."
              className="max-w-none items-start"
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {services.map((service, i) => (
                <Reveal as="li" key={service.id} delay={i * 60}>
                  <Link
                    to="/services"
                    className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-brand-500/40 hover:shadow-lg hover:shadow-navy-950/5"
                  >
                    <service.icon
                      className="h-5 w-5 shrink-0 text-brand-500 transition-colors group-hover:text-brand-600"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-navy-950">{service.title}</span>
                    <ArrowRight
                      className="ml-auto h-4 w-4 text-muted transition-all group-hover:translate-x-1 group-hover:text-brand-500"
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
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal className="rounded-lg border border-slate-200 bg-surface p-8 sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-navy-950 text-cyan-400">
              <Target className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-bold text-navy-950">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-muted">
              To deliver dependable, innovative and cost-effective technology integration solutions
              that create smarter, safer and more connected environments.
            </p>
          </Reveal>
          <Reveal delay={150} className="rounded-lg border border-slate-200 bg-surface p-8 sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-brand-500 text-white">
              <Eye className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-bold text-navy-950">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-muted">
              To become a trusted international technology integration partner, recognized for
              engineering excellence, innovation and customer satisfaction.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our commitment */}
      <section className="bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                dark
                align="left"
                eyebrow="Our Commitment"
                title="Technology That Creates Possibilities"
                className="max-w-none items-start"
              />
              <Reveal delay={150}>
                <div className="mt-6 space-y-4 leading-relaxed text-slate-300">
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
                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-white">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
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
                    className="rounded-lg bg-white/5 p-6 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10"
                  >
                    <Icon className="h-6 w-6 text-cyan-400" strokeWidth={1.75} aria-hidden="true" />
                    <h3 className="mt-4 font-bold text-white">{title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{description}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Skyron Difference"
            title="Why Choose Us"
            subtitle="The qualities that make us a trusted technology integration partner."
          />
          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={(i % 3) * 100} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-navy-950 text-cyan-400">
                  <Icon className="h-5.5 w-5.5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-navy-950">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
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
            <Crosshair className="mx-auto h-10 w-10 text-cyan-400" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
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
              <Button to="/services" variant="secondary">
                Explore Our Services
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
