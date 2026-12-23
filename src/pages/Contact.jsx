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
import Reveal from '../components/animations/Reveal'
import WhatsAppIcon from '../components/WhatsAppIcon'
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

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xvkrvbdg'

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
  'w-full rounded-md border border-line bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 transition-[border-color,box-shadow] duration-200 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15'
const errorCls = 'mt-1.5 text-xs font-medium text-red-700'
const labelCls = 'mb-1.5 block text-sm font-medium text-charcoal'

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
    const serviceLabel =
      services.find((s) => s.id === form.service)?.title ?? 'Other / Not Sure'
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ ...form, service: serviceLabel }),
      })
      if (!response.ok) throw new Error('Form submission failed')
      setStatus('success')
      setForm(initialForm)
    } catch {
      setStatus('error')
    }
  }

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
              <span className="text-mint">Contact</span>
            </nav>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-ivory sm:text-5xl">
              Let's Start a Conversation
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist/85">
              Have a technology project in mind? Tell us about your requirements and our team will
              get back to you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-5 lg:px-8">
          {/* Contact details */}
          <Reveal className="lg:col-span-2">
            <h2 className="font-display text-2xl font-medium text-forest">Get in Touch</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Reach out to discuss your project, request a consultation, or learn more about our
              integrated technology solutions.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-mint/40 bg-forest text-mint">
                  <Mail className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Email</h3>
                  <a
                    href="mailto:info@skyrontech.ae"
                    className="mt-0.5 inline-block text-sm text-muted transition-colors duration-200 hover:text-forest"
                  >
                    info@skyrontech.ae
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-mint/40 bg-forest text-mint">
                  <Phone className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Phone</h3>
                  <a
                    href="tel:+971553948971"
                    className="mt-0.5 inline-block text-sm text-muted transition-colors duration-200 hover:text-forest"
                  >
                    +971 55 394 8971
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-mint/40 bg-forest text-mint">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">WhatsApp</h3>
                  <a
                    href="https://wa.me/971553948971"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-sm text-muted transition-colors duration-200 hover:text-forest"
                  >
                    +971 55 394 8971
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-mint/40 bg-forest text-mint">
                  <MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Office</h3>
                  <p className="mt-0.5 text-sm text-muted">Al Danah, Abu Dhabi, UAE</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-mint/40 bg-forest text-mint">
                  <Clock className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Business Hours</h3>
                  <p className="mt-0.5 text-sm text-muted">8:00 AM – 6:00 PM</p>
                  <p className="mt-0.5 text-sm text-muted">Monday – Saturday · Sunday closed</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 rounded-xl border border-line bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-charcoal">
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
            <div className="rounded-xl border border-line bg-white p-6 shadow-xl shadow-forest/10 sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-10 text-center" role="status">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-mint/50 bg-forest text-mint">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-medium text-forest">Thank You</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    Thank you for your enquiry. Our team has received your message and will get
                    back to you shortly.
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
                  <h2 className="font-display text-2xl font-medium text-forest">Send an Enquiry</h2>
                  <p className="mt-2 text-sm text-muted">
                    Fields marked <span className="text-forest">*</span> are required.
                  </p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelCls}>
                        Full Name <span className="text-forest">*</span>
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
                        Email <span className="text-forest">*</span>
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
                        Service Interested In <span className="text-forest">*</span>
                      </label>
                      <select
                        id="service"
                        value={form.service}
                        onChange={set('service')}
                        className={`${inputCls} ${form.service ? '' : 'text-muted/60'}`}
                        aria-invalid={!!errors.service}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                      >
                        <option value="" disabled>Select a service…</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id} className="bg-white text-charcoal">
                            {s.title}
                          </option>
                        ))}
                        <option value="other" className="bg-white text-charcoal">
                          Other / Not Sure
                        </option>
                      </select>
                      {errors.service && (
                        <p id="service-error" className={errorCls} role="alert">{errors.service}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className={labelCls}>
                        Message <span className="text-forest">*</span>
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
                    <p className="mt-5 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700" role="alert">
                      Something went wrong. Please try again or contact us directly.
                    </p>
                  )}

                  <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-end">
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
      <section className="bg-mist">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-medium text-forest">Prefer to Explore First?</h2>
            <p className="mt-2 text-muted">
              Browse our solutions and upcoming projects to see how we can support your environment.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button to="/solutions" variant="primary">
                Explore Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/projects" variant="outline">
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
