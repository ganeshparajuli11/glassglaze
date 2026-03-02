import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@/shared/lib/utils'
import { useEffect, useRef, useState } from 'react'

const primaryLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
]

const secondaryLinks = [
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/why-choose-us', label: 'Why Choose Us' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/faq', label: 'FAQ' },
  { href: '/service-areas', label: 'Service Areas' },
]

function formatTime(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone,
  }).format(date)
}

export function SiteHeader() {
  const { pathname } = useLocation()
  const [now, setNow] = useState(() => Date.now())
  const [useLightHeader, setUseLightHeader] = useState(false)
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const closeTimerRef = useRef(0)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const updateHeaderTheme = () => {
      if (pathname !== '/') {
        setUseLightHeader(true)
        return
      }

      const heroThreshold = window.innerHeight * 0.72
      setUseLightHeader(window.scrollY > heroThreshold)
    }

    updateHeaderTheme()
    window.addEventListener('scroll', updateHeaderTheme, { passive: true })
    window.addEventListener('resize', updateHeaderTheme)

    return () => {
      window.removeEventListener('scroll', updateHeaderTheme)
      window.removeEventListener('resize', updateHeaderTheme)
    }
  }, [pathname])

  const nowDate = new Date(now)
  const franceTime = formatTime(nowDate, 'Europe/Paris')
  const australiaTime = formatTime(nowDate, 'Australia/Sydney')
  const textColorClass = useLightHeader ? 'text-black' : 'text-white'
  const mutedTextColorClass = useLightHeader ? 'text-black/80' : 'text-white/95'
  const isMoreActive = secondaryLinks.some((link) => pathname.startsWith(link.href))

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }

  const openMoreMenu = () => {
    window.clearTimeout(closeTimerRef.current)
    setIsMoreOpen(true)
  }

  const closeMoreMenu = () => {
    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => setIsMoreOpen(false), 130)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setIsMoreOpen(false), 0)
    return () => window.clearTimeout(timer)
  }, [pathname])

  useEffect(
    () => () => {
      window.clearTimeout(closeTimerRef.current)
    },
    [],
  )

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-5 pt-5 sm:px-8 sm:pt-6">
      <div
        className={cn(
          'pointer-events-auto flex items-start justify-between rounded-xl px-3 py-2 transition-all duration-500',
          textColorClass,
          useLightHeader && 'border border-black/10 bg-white/78 shadow-sm backdrop-blur-md',
        )}
      >
        <NavLink className="leading-none tracking-tight" onClick={handleLogoClick} to="/">
          <p className="text-[26px] font-semibold">Everest</p>
          <p className="text-[11px] uppercase tracking-[0.18em]">Double Glazing</p>
        </NavLink>
        <nav className="hidden items-center gap-6 lg:flex">
          {primaryLinks.map((link) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  'rounded-full px-3 py-1.5 text-sm uppercase tracking-[0.08em] transition',
                  mutedTextColorClass,
                  useLightHeader
                    ? 'hover:bg-black/8 hover:text-black'
                    : 'hover:bg-white/10 hover:text-white',
                  isActive &&
                    (useLightHeader
                      ? 'bg-black text-white hover:bg-black hover:text-white'
                      : 'bg-white text-black hover:bg-white hover:text-black'),
                )
              }
              key={link.href}
              to={link.href}
            >
              {link.label}
            </NavLink>
          ))}
          <div
            className="relative"
            onMouseEnter={openMoreMenu}
            onMouseLeave={closeMoreMenu}
          >
            <button
              className={cn(
                'rounded-full px-3 py-1.5 text-sm uppercase tracking-[0.08em] transition',
                mutedTextColorClass,
                useLightHeader
                  ? 'hover:bg-black/8 hover:text-black'
                  : 'hover:bg-white/10 hover:text-white',
                isMoreActive &&
                  (useLightHeader
                    ? 'bg-black text-white hover:bg-black hover:text-white'
                    : 'bg-white text-black hover:bg-white hover:text-black'),
              )}
              onClick={() => setIsMoreOpen((previous) => !previous)}
              type="button"
            >
              More
            </button>
            <div
              className={cn(
                'absolute right-0 top-full min-w-52 rounded-xl border p-2 shadow-lg transition duration-200',
                isMoreOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
                useLightHeader
                  ? 'border-black/12 bg-white text-black'
                  : 'border-white/25 bg-black/90 text-white backdrop-blur-md',
              )}
            >
              {secondaryLinks.map((link) => (
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      'block rounded-lg px-3 py-2 text-xs uppercase tracking-[0.1em] transition',
                      useLightHeader
                        ? 'text-black/80 hover:bg-black/6 hover:text-black'
                        : 'text-white/85 hover:bg-white/10 hover:text-white',
                      isActive && (useLightHeader ? 'bg-black/8 text-black' : 'bg-white/15 text-white'),
                    )
                  }
                  key={link.href}
                  to={link.href}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>
        <button className={cn('text-sm uppercase tracking-[0.12em] lg:hidden', mutedTextColorClass)}>Menu</button>
        <div className={cn('hidden text-right text-xs leading-tight uppercase tracking-[0.08em] sm:block', mutedTextColorClass)}>
          <p>FR {franceTime}</p>
          <p>AUS {australiaTime}</p>
        </div>
      </div>
    </header>
  )
}
