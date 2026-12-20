import { useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { services } from '../data/services'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.email.trim()) errors.email = 'Email is required.'
  else if (!emailRegex.test(form.email.trim())) errors.email = 'Please enter a valid email address.'
  if (form.phone && !/^[+()\d\s-]{7,20}$/.test(form.phone.trim()))
    errors.phone = 'Please enter a valid phone number.'
  if (!form.service) errors.service = 'Please select a service.'
  if (!form.message.trim()) errors.message = 'Message is required.'
  else if (form.message.trim().length < 10)
    errors.message = 'Please provide a little more detail (at least 10 characters).'
  return errors
}

const inputCls =
  'w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-navy-950 placeholder:text-slate-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20'
const errorCls = 'mt-1.5 text-xs font-medium text-red-600'
const labelCls = 'mb-1.5 block text-sm font-semibold text-navy-950'

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    setStatus('sending')
    // Simulated submission delay — replace with a real endpoint/form service.
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setStatus('success')
    setForm(initialForm)
  }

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
              <span className="text-cyan-400">Contact</span>
            </nav>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Let's Start a Conversation
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              Have a technology project in mind? Tell us about your requirements and our team will
              get back to you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-5 lg:px-8">
          {/* Contact details */}
          <Reveal className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-navy-950">Get in Touch</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Reach out to discuss your project, request a consultation, or learn more about our
              integrated technology solutions.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface text-brand-500">
                  <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-950">Email</h3>
                  <p className="mt-0.5 text-sm text-muted">[Official email address]</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface text-brand-500">
                  <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-950">Phone</h3>
                  <p className="mt-0.5 text-sm text-muted">[Official phone number]</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface text-brand-500">
                  <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-950">Office</h3>
                  <p className="mt-0.5 text-sm text-muted">[Office address]</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface text-brand-500">
                  <Clock className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-950">Business Hours</h3>
                  <p className="mt-0.5 text-sm text-muted">[Office hours]</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 rounded-lg border border-slate-200 bg-surface p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-navy-950">
                What Happens Next?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Our team reviews every enquiry and responds with an initial assessment and next
                steps — typically within one business day.
              </p>
            </div>
          </Reveal>

          {/* Enquiry form */}
          <Reveal delay={150} className="lg:col-span-3">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-navy-950/5 sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-10 text-center" role="status">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 text-2xl font-bold text-navy-950">Thank You</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    Thank you for your enquiry. This form is currently in demo mode, so your
                    message has not been transmitted yet — it will be delivered once connected to
                    a live backend or form service.
                  </p>
                  <Button
                    to="/"
                    variant="outline"
                    className="mt-8"
                    onClick={() => setStatus('idle')}
                  >
                    Back to Home
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="text-2xl font-bold text-navy-950">Send an Enquiry</h2>
                  <p className="mt-2 text-sm text-muted">
                    Fields marked <span className="text-brand-500">*</span> are required.
                  </p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelCls}>
                        Full Name <span className="text-brand-500">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={set('name')}
                        className={inputCls}
                        placeholder="Your name"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" className={errorCls} role="alert">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className={labelCls}>
                        Email <span className="text-brand-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={set('email')}
                        className={inputCls}
                        placeholder="you@company.com"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className={errorCls} role="alert">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelCls}>Phone Number</label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={set('phone')}
                        className={inputCls}
                        placeholder="+00 000 000 0000"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                      />
                      {errors.phone && (
                        <p id="phone-error" className={errorCls} role="alert">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className={labelCls}>Company Name</label>
                      <input
                        id="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={set('company')}
                        className={inputCls}
                        placeholder="Your organization"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="service" className={labelCls}>
                        Service Interested In <span className="text-brand-500">*</span>
                      </label>
                      <select
                        id="service"
                        value={form.service}
                        onChange={set('service')}
                        className={`${inputCls} ${form.service ? '' : 'text-slate-400'}`}
                        aria-invalid={!!errors.service}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                      >
                        <option value="" disabled>Select a service…</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id} className="text-navy-950">
                            {s.title}
                          </option>
                        ))}
                        <option value="other" className="text-navy-950">
                          Other / Not Sure
                        </option>
                      </select>
                      {errors.service && (
                        <p id="service-error" className={errorCls} role="alert">{errors.service}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className={labelCls}>
                        Message <span className="text-brand-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={set('message')}
                        className={`${inputCls} resize-y`}
                        placeholder="Tell us about your project, timeline and requirements…"
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      />
                      {errors.message && (
                        <p id="message-error" className={errorCls} role="alert">{errors.message}</p>
                      )}
                    </div>
                  </div>

                  {status === 'error' && (
                    <p className="mt-5 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
                      Something went wrong. Please try again or contact us directly.
                    </p>
                  )}

                  <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-sm text-xs leading-relaxed text-slate-400">
                      This form is currently in demo mode — submissions are not yet sent to a live
                      backend. It is ready to connect to your email service or CRM.
                    </p>
                    <Button type="submit" variant="primary" disabled={status === 'sending'}>
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Enquiry
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-navy-950">Prefer to Explore First?</h2>
            <p className="mt-2 text-muted">
              Browse our services and solutions to see how we can support your environment.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button to="/services" variant="outline">
                View Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/solutions" variant="outline">
                View Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
