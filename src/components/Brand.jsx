import { Link } from 'react-router'

export default function Brand({ variant = 'light' }) {
  const isDark = variant === 'dark'

  return (
    <Link
      to="/"
      className="flex items-center gap-3"
      aria-label="Skyron Technologies LLC-SPC — Home"
    >
      <div className={`flex items-center justify-center ${isDark ? 'rounded-lg bg-white p-2' : ''}`}>
        <img
          src={isDark ? '/logo.jpg' : '/logo-navbar.png'}
          alt="Skyron Technologies LLC-SPC logo"
          className="h-10 w-10 object-contain"
        />
      </div>
      <span className="flex flex-col leading-none">
        <span
          className={`text-base font-extrabold tracking-[0.18em] ${
            isDark ? 'text-white' : 'text-navy-950'
          }`}
        >
          SKYRON
        </span>
        <span className="mt-1 flex items-baseline gap-1.5">
          <span
            className={`text-[10px] font-medium uppercase tracking-[0.3em] ${
              isDark ? 'text-cyan-400' : 'text-brand-500'
            }`}
          >
            TECHNOLOGIES
          </span>
          <span
            className={`text-[8px] font-semibold uppercase tracking-[0.2em] ${
              isDark ? 'text-cyan-400' : 'text-brand-500'
            }`}
          >
            LLC-SPC
          </span>
        </span>
      </span>
    </Link>
  )
}
