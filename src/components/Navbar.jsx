import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Button from '../components/Button'
import Brand from '../components/Brand'
import { easing, staggerContainer, staggerItem } from '../animations/variants'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const [prevPath, setPrevPath] = useState(pathname)
  const reduceMotion = useReducedMotion()

  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const mobileMenu = (
    <ul className="space-y-1 px-4 py-4">
      {links.map((link) => (
        <li key={link.to}>
          <NavLink
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `block rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? 'bg-mint/20 text-forest'
                  : 'text-charcoal/75 hover:bg-mist hover:text-forest'
              }`
            }
          >
            {link.label}
          </NavLink>
        </li>
      ))}
      <li className="pt-2">
        <Button to="/contact" variant="primary" className="w-full">
          Get in Touch
        </Button>
      </li>
    </ul>
  )

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: easing }}
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-line bg-ivory/95 shadow-lg shadow-forest/10'
          : 'border-line/70 bg-ivory/85'
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Brand src="/logo-navbar.png" imgClassName="w-[168px] sm:w-[200px] lg:w-[220px]" />

        <ul className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `group relative rounded-md px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-forest' : 'text-charcoal/70 hover:text-forest'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-mint transition-all duration-300 ${
                        isActive
                          ? 'scale-x-100 opacity-100'
                          : 'scale-x-50 opacity-0 group-hover:scale-x-100 group-hover:opacity-70'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button to="/contact" variant="primary" className="px-5 py-2.5">
            Get in Touch
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-charcoal transition-colors duration-200 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {reduceMotion ? (
        open && (
          <div
            id="mobile-menu"
            className="overflow-hidden border-t border-line bg-ivory lg:hidden"
          >
            {mobileMenu}
          </div>
        )
      ) : (
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ maxHeight: 0, opacity: 0 }}
              animate={{ maxHeight: '24rem', opacity: 1 }}
              exit={{ maxHeight: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: easing }}
              className="overflow-hidden border-t border-line bg-ivory lg:hidden"
            >
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={staggerContainer({ staggerChildren: 0.05 })}
                className="space-y-1 px-4 py-4"
              >
                {links.map((link) => (
                  <motion.li key={link.to} variants={staggerItem}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `block rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? 'bg-mint/20 text-forest'
                            : 'text-charcoal/75 hover:bg-mist hover:text-forest'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
                <motion.li variants={staggerItem} className="pt-2">
                  <Button to="/contact" variant="primary" className="w-full">
                    Get in Touch
                  </Button>
                </motion.li>
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.header>
  )
}
