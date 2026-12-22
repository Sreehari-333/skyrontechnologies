import { Link } from 'react-router'

export default function Brand({ className = '', imgClassName = 'w-[180px]' }) {
  return (
    <Link
      to="/"
      className={`flex items-center ${className}`}
      aria-label="Skyron Technologies LLC-SPC — Home"
    >
      <img
        src="/logo-transparent.png"
        alt="Skyron Technologies LLC-SPC logo"
        className={`h-auto max-w-full object-contain ${imgClassName}`}
        width={774}
        height={229}
      />
    </Link>
  )
}
