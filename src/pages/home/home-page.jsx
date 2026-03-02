import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

const showcaseItems = [
  {
    title: 'Retrofit Double Glazing',
    meta: 'Existing Frames, No Full Replacement',
    year: 'Core Service',
    description:
      'Lower cost than full window replacement, faster installation, less mess, and your existing frame character stays intact.',
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Climate + Noise Upgrade',
    meta: 'Canberra Comfort Focus',
    year: 'Performance',
    description:
      'Up to 40% better insulation, reduced outside noise, lower energy bills, and a cleaner modern finish.',
    image:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1500&q=80',
  },
]

const benefits = [
  'Up to 40% better insulation in terms of temperature',
  'Reduced outside noise',
  'Lower energy bills',
  'Higher energy efficient rating',
  'Increased property value',
  'Cleaner modern look',
]

const trustItems = [
  'Fully Insured',
  'AS1288 Compliant',
  'Australian Standard Glass',
  'Written Warranty',
  'Completion Certificate Provided',
  'Licensed where required',
]

const processSteps = [
  'Free Inspection and Measure',
  'Detailed Quotation',
  'Glass Manufacturing',
  'Professional Installation and old glass removal',
  'Final Inspection and Completion Certificate',
]

const whyChooseItems = [
  'Retrofit specialists (no full demolition replacement)',
  'Competitive pricing',
  'Local ACT business',
  'Fast lead times',
  'Locally manufactured product',
  'Eco friendly solutions',
  'High quality materials',
  'Strong 10-year warranty',
  'Professional and clean finish',
]

const reviewItems = [
  {
    quote:
      'The house stayed warmer through winter and street noise dropped immediately. The retrofit approach saved us from major replacement costs.',
    person: 'Homeowner, Gungahlin',
  },
  {
    quote:
      'Quick measure, clear quote, and very clean install. We noticed lower heating usage within weeks.',
    person: 'Homeowner, Belconnen',
  },
  {
    quote:
      'Professional team and great communication from start to finish. The upgraded windows look premium.',
    person: 'Homeowner, Queanbeyan',
  },
]

const faqItems = [
  'Is retrofit cheaper than full window replacement?',
  'How long does installation take?',
  'Do you replace window frames?',
  'Is double glazing worth it in Canberra?',
  'What is Low-E glass?',
  'What areas do you service?',
]

const serviceAreas = [
  'Canberra',
  'Queanbeyan',
  'Googong',
  'Gungahlin',
  'Belconnen',
  'Woden',
  'Tuggeranong',
  'Regional NSW',
]

const AUTOPLAY_DURATION_MS = 6500

const beforeAfterProjects = [
  {
    id: 'retrofit-living',
    title: 'Canberra Retrofit Transformation',
    subtitle: 'Before and After Preview',
    location: 'ACT Residential Upgrade',
    beforeImage: '/projects/before-after-01-before.jpg',
    afterImage: '/projects/before-after-01-after.jpg',
    fallbackBefore:
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1900&q=80',
    fallbackAfter:
      'https://images.unsplash.com/photo-1613977257592-487ecd136cc3?auto=format&fit=crop&w=1900&q=80',
  },
  {
    id: 'timber-frame-upgrade',
    title: 'Timber Frame Upgrade',
    subtitle: 'Noise and Heat Retention Improvement',
    location: 'Queanbeyan Family Home',
    beforeImage: '/projects/before-after-02-before.jpg',
    afterImage: '/projects/before-after-02-after.jpg',
    fallbackBefore:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1900&q=80',
    fallbackAfter:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1900&q=80',
  },
  {
    id: 'aluminium-window-refresh',
    title: 'Aluminium Window Refresh',
    subtitle: 'Clean Modern Finish',
    location: 'Belconnen Retrofit Project',
    beforeImage: '/projects/before-after-03-before.jpg',
    afterImage: '/projects/before-after-03-after.jpg',
    fallbackBefore:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1900&q=80',
    fallbackAfter:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1900&q=80',
  },
]

export function HomePage() {
  const pageRef = useRef(null)
  const cursorRef = useRef(null)
  const hoverCountRef = useRef(0)
  const autoplayRafRef = useRef(0)
  const autoplayProgressRef = useRef(0)
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [splitPositions, setSplitPositions] = useState(() => beforeAfterProjects.map(() => 54))
  const [isProjectCarouselHovered, setIsProjectCarouselHovered] = useState(false)
  const [autoplayProgress, setAutoplayProgress] = useState(0)
  const activeProject = beforeAfterProjects[activeProjectIndex]
  const splitPosition = splitPositions[activeProjectIndex] ?? 54

  useEffect(() => {
    autoplayProgressRef.current = autoplayProgress
  }, [autoplayProgress])

  useEffect(() => {
    if (!pageRef.current || !cursorRef.current) return undefined

    gsap.registerPlugin(ScrollTrigger)
    let removePointerMoveListener = () => {}

    const context = gsap.context(() => {
      const pointerFine = window.matchMedia('(pointer:fine)').matches
      const cursor = cursorRef.current

      gsap.set(cursor, { autoAlpha: 0, scale: 0.7, xPercent: -50, yPercent: -50 })

      if (pointerFine) {
        const moveX = gsap.quickTo(cursor, 'x', { duration: 0.2, ease: 'power3.out' })
        const moveY = gsap.quickTo(cursor, 'y', { duration: 0.2, ease: 'power3.out' })

        const handlePointerMove = (event) => {
          moveX(event.clientX)
          moveY(event.clientY)
        }

        window.addEventListener('pointermove', handlePointerMove)
        removePointerMoveListener = () => {
          window.removeEventListener('pointermove', handlePointerMove)
        }
      }

      gsap.from('.hero-reveal', {
        y: 72,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
      })

      gsap.fromTo(
        '.hero-bg-parallax',
        { scale: 1.14, yPercent: -6 },
        {
          scale: 1,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      const cards = gsap.utils.toArray('.showcase-card')

      cards.forEach((card, index) => {
        const image = card.querySelector('[data-parallax-image]')
        const mediaWrap = card.querySelector('[data-parallax-wrap]')

        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -10, scale: 1.1 },
            {
              yPercent: 10,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        }

        if (mediaWrap) {
          gsap.fromTo(
            mediaWrap,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        }

        gsap.from(card, {
          y: 90,
          autoAlpha: 0,
          duration: 1.1,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
          },
        })
      })

      gsap.from('.benefit-reveal', {
        y: 70,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.benefits-section',
          start: 'top 80%',
        },
      })

      gsap.fromTo(
        '.benefits-bg-parallax',
        { yPercent: -8, scale: 1.1 },
        {
          yPercent: 10,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.benefits-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.from('.trust-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: '.trust-section',
          start: 'top 84%',
        },
      })

      gsap.from('.before-after-reveal', {
        y: 72,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.before-after-section',
          start: 'top 82%',
        },
      })

      gsap.fromTo(
        '.before-after-stage',
        { y: 80, scale: 0.95, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.before-after-stage',
            start: 'top 80%',
          },
        },
      )

      gsap.fromTo(
        '.before-after-glow',
        { yPercent: -10, scale: 1.2, autoAlpha: 0.6 },
        {
          yPercent: 10,
          scale: 1,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.before-after-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.fromTo(
        '.before-after-stage',
        { backgroundPosition: '50% 0%' },
        {
          backgroundPosition: '50% 100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.before-after-stage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.from('.process-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-section',
          start: 'top 83%',
        },
      })

      gsap.utils.toArray('.parallax-card').forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: index % 2 === 0 ? -18 : 18 },
          {
            y: index % 2 === 0 ? 18 : -18,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      gsap.from('.choose-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.choose-section',
          start: 'top 83%',
        },
      })

      gsap.from('.review-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reviews-section',
          start: 'top 83%',
        },
      })

      gsap.from('.faq-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.faq-section',
          start: 'top 83%',
        },
      })

      gsap.from('.area-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.areas-section',
          start: 'top 83%',
        },
      })

      gsap.from('.final-cta-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.final-cta-section',
          start: 'top 84%',
        },
      })
    }, pageRef)

    return () => {
      removePointerMoveListener()
      context.revert()
    }
  }, [])

  useEffect(() => {
    if (!pageRef.current) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        '.before-after-active',
        { autoAlpha: 0, y: 40, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' },
      )

      gsap.fromTo(
        '.before-after-meta',
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.06 },
      )
    }, pageRef)

    return () => context.revert()
  }, [activeProjectIndex])

  const showCursor = () => {
    hoverCountRef.current += 1
    gsap.to(cursorRef.current, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.24,
      ease: 'power3.out',
    })
  }

  const hideCursor = () => {
    hoverCountRef.current = Math.max(hoverCountRef.current - 1, 0)

    if (hoverCountRef.current === 0) {
      gsap.to(cursorRef.current, {
        autoAlpha: 0,
        scale: 0.7,
        duration: 0.2,
        ease: 'power3.out',
      })
    }
  }

  const updateSplitPosition = (value) => {
    setSplitPositions((previous) =>
      previous.map((position, index) => (index === activeProjectIndex ? value : position)),
    )
  }

  const nextProject = useCallback(() => {
    setActiveProjectIndex((previous) => (previous + 1) % beforeAfterProjects.length)
    setAutoplayProgress(0)
    autoplayProgressRef.current = 0
  }, [])

  const previousProject = useCallback(() => {
    setActiveProjectIndex((previous) =>
      previous === 0 ? beforeAfterProjects.length - 1 : previous - 1,
    )
    setAutoplayProgress(0)
    autoplayProgressRef.current = 0
  }, [])

  useEffect(() => {
    if (isProjectCarouselHovered) return undefined

    let startTime = performance.now() - autoplayProgressRef.current * AUTOPLAY_DURATION_MS

    const animateProgress = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / AUTOPLAY_DURATION_MS, 1)

      autoplayProgressRef.current = progress
      setAutoplayProgress(progress)

      if (progress >= 1) {
        nextProject()
        return
      }

      autoplayRafRef.current = window.requestAnimationFrame(animateProgress)
    }

    autoplayRafRef.current = window.requestAnimationFrame(animateProgress)

    return () => {
      window.cancelAnimationFrame(autoplayRafRef.current)
      startTime = 0
    }
  }, [activeProjectIndex, isProjectCarouselHovered, nextProject])

  return (
    <div ref={pageRef}>
      <section className="hero-section relative min-h-screen overflow-hidden bg-black text-white">
        <img
          alt="Night city lights and architecture"
          className="hero-bg-parallax absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1900&q=80"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(255,68,0,0.18),transparent_45%)]" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-[1700px] flex-col justify-end gap-10 px-5 pb-10 pt-28 sm:px-8 sm:pb-14 lg:px-12 lg:pb-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-7">
              <h1 className="hero-reveal max-w-[950px] text-[clamp(3.25rem,10vw,9.5rem)] font-semibold leading-[0.9] tracking-tight">
                Everest Double Glazing.
                <br />
                Clear Choice for Comfort.
              </h1>

              <div className="hero-reveal flex flex-wrap items-center gap-4">
                <Link
                  className="rounded-full border border-white px-7 py-3 text-xl font-medium transition hover:bg-white hover:text-black"
                  to="/contact"
                >
                  Get Free Quote
                </Link>
                <a
                  className="rounded-full border border-white/70 px-7 py-3 text-xl font-medium transition hover:bg-white hover:text-black"
                  href="tel:0497182848"
                >
                  Call 0497 182 848
                </a>
              </div>
            </div>

            <div className="hero-reveal max-w-[460px] space-y-5 pb-2 lg:justify-self-end">
              <p className="text-[clamp(1.45rem,2vw,2.6rem)] font-medium leading-tight">
                Energy Efficient. Noise Reduction. Save on Bills.
              </p>
              <p className="text-xl leading-snug text-white/85">
                We retrofit double-glazed glass into your existing aluminium or timber frames, with
                faster installation and less disruption than full window replacement.
              </p>
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-white/75">
                Scroll to discover
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#ececec] pb-24 pt-20 text-[#0d0d0d] sm:pb-28 sm:pt-24 lg:pb-36 lg:pt-32">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-3xl space-y-5 sm:mb-16">
            <p className="text-xs uppercase tracking-[0.18em] text-black/70">Problem + Solution</p>
            <h2 className="text-[clamp(2rem,5vw,4.7rem)] font-semibold leading-[0.95] tracking-tight">
              Is your home too cold in winter and too hot in summer?
            </h2>
            <p className="max-w-2xl text-lg leading-snug text-black/70">
              We specialise in retrofitting double-glazed glass into your existing frames. That means
              lower cost, less disruption, and better insulation without full demolition replacement.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {showcaseItems.map((item, index) => (
              <article className="showcase-card parallax-card space-y-6" key={item.title}>
                <div
                  className={[
                    'group relative overflow-hidden bg-black',
                    index % 2 === 1 ? 'lg:mt-24' : '',
                  ].join(' ')}
                  data-parallax-wrap
                  onMouseEnter={showCursor}
                  onMouseLeave={hideCursor}
                >
                  <img
                    alt={item.title}
                    className="h-[68svh] min-h-[420px] w-full object-cover will-change-transform transition duration-700 group-hover:scale-105"
                    data-parallax-image
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45" />
                  <button className="absolute left-8 top-8 hidden h-28 w-28 rounded-full bg-black/60 text-2xl font-medium text-white transition-transform duration-300 group-hover:scale-110 md:block">
                    View
                  </button>
                </div>
                <div className="space-y-2">
                  <h3 className="text-[clamp(1.8rem,3vw,3rem)] font-medium leading-none tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm uppercase tracking-[0.1em] text-black/60">
                    {item.meta} • {item.year}
                  </p>
                  <p className="max-w-xl text-base leading-relaxed text-black/70">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="benefits-section relative overflow-hidden bg-black py-20 text-white sm:py-24 lg:py-32">
        <img
          alt="Modern home windows at night"
          className="benefits-bg-parallax absolute inset-0 h-full w-full object-cover opacity-30"
          src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80"
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div className="space-y-6">
              <p className="benefit-reveal text-xs uppercase tracking-[0.18em] text-white/70">
                Benefits
              </p>
              <h2 className="benefit-reveal text-[clamp(2rem,5vw,4.7rem)] font-semibold leading-[0.95] tracking-tight">
                Why homeowners choose Everest Double Glazing
              </h2>
              <p className="benefit-reveal max-w-2xl text-lg leading-relaxed text-white/80">
                Retrofit your existing windows and get year-round comfort without full frame
                replacement.
              </p>
              <div className="benefit-reveal flex flex-wrap items-center gap-4 pt-2">
                <Link
                  className="rounded-full border border-white px-7 py-3 text-lg font-medium transition hover:bg-white hover:text-black"
                  to="/contact"
                >
                  Book Your Free Measure and Quote Today
                </Link>
                <a
                  className="rounded-full border border-white/70 px-7 py-3 text-lg font-medium transition hover:bg-white hover:text-black"
                  href="tel:0497182848"
                >
                  Call Now
                </a>
              </div>
            </div>

            <div className="grid gap-3 self-end sm:grid-cols-2">
              {benefits.map((item) => (
                <div
                  className="benefit-reveal parallax-card rounded-2xl border border-white/25 bg-white/10 p-5 text-base leading-snug backdrop-blur-sm"
                  key={item}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="trust-section bg-[#f4f4f4] py-20 text-[#0d0d0d] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="space-y-5">
              <p className="trust-reveal text-xs uppercase tracking-[0.18em] text-black/65">
                Trust and Compliance
              </p>
              <h2 className="trust-reveal text-[clamp(1.9rem,4.5vw,4.2rem)] font-semibold leading-[0.95] tracking-tight">
                Built to Australian standards with transparent workmanship.
              </h2>
              <p className="trust-reveal max-w-2xl text-lg leading-relaxed text-black/70">
                Our retrofit installations are done professionally, documented clearly, and backed by
                written guarantees for long-term confidence.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {trustItems.map((item) => (
                <div
                  className="trust-reveal parallax-card rounded-xl border border-black/15 bg-white p-4 text-sm font-medium uppercase tracking-[0.08em] text-black/80"
                  key={item}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-black p-6 text-white sm:mt-12 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="trust-reveal text-xl leading-tight sm:text-2xl">
                Ready to upgrade your existing windows without full replacement?
              </p>
              <div className="trust-reveal flex flex-wrap gap-3">
                <Link
                  className="rounded-full border border-white px-6 py-2.5 text-sm font-medium uppercase tracking-[0.08em] transition hover:bg-white hover:text-black"
                  to="/contact"
                >
                  Get Free Quote
                </Link>
                <a
                  className="rounded-full border border-white/70 px-6 py-2.5 text-sm font-medium uppercase tracking-[0.08em] transition hover:bg-white hover:text-black"
                  href="tel:0497182848"
                >
                  Call 0497 182 848
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="before-after-section relative overflow-hidden bg-[#0a0a0a] py-20 text-white sm:py-24 lg:py-32">
        <div className="before-after-glow absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,255,255,0.08),transparent_40%),radial-gradient(circle_at_80%_75%,rgba(236,81,33,0.18),transparent_45%)]" />
        <div className="relative z-10 mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-5 sm:mb-14">
            <p className="before-after-reveal text-xs uppercase tracking-[0.18em] text-white/70">
              Projects and Gallery
            </p>
            <h2 className="before-after-reveal text-[clamp(2rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-tight">
              Slide to see the before and after transformation.
            </h2>
            <p className="before-after-reveal text-lg leading-relaxed text-white/80">
              This section previews real retrofit outcomes. Drop your project photos and compare the
              original glazing with the upgraded double-glazed finish.
            </p>
          </div>

          <article
            className="before-after-reveal space-y-5"
            onMouseEnter={() => setIsProjectCarouselHovered(true)}
            onMouseLeave={() => setIsProjectCarouselHovered(false)}
          >
            <div className="before-after-meta mb-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {beforeAfterProjects.map((project, index) => (
                  <button
                    className={[
                      'rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.1em] transition',
                      index === activeProjectIndex
                        ? 'border-white bg-white text-black'
                        : 'border-white/35 text-white/80 hover:border-white/70',
                    ].join(' ')}
                    key={project.id}
                    onClick={() => {
                      setActiveProjectIndex(index)
                      setAutoplayProgress(0)
                      autoplayProgressRef.current = 0
                    }}
                    type="button"
                  >
                    Project {index + 1}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="rounded-full border border-white/45 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.1em] text-white/85 transition hover:border-white"
                  onClick={previousProject}
                  type="button"
                >
                  Prev
                </button>
                <button
                  className="rounded-full border border-white/45 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.1em] text-white/85 transition hover:border-white"
                  onClick={nextProject}
                  type="button"
                >
                  Next
                </button>
              </div>
            </div>
            <div className="before-after-meta mb-4 grid grid-cols-3 gap-2">
              {beforeAfterProjects.map((project, index) => (
                <div className="h-1.5 overflow-hidden rounded-full bg-white/20" key={`${project.id}-progress`}>
                  <div
                    className="h-full rounded-full bg-white transition-[width]"
                    style={{
                      width: `${
                        index < activeProjectIndex
                          ? 100
                          : index > activeProjectIndex
                            ? 0
                            : autoplayProgress * 100
                      }%`,
                    }}
                  />
                </div>
              ))}
            </div>
            <div
              className="before-after-active before-after-stage parallax-card group relative isolate overflow-hidden rounded-2xl border border-white/20 bg-black shadow-[0_0_120px_rgba(236,81,33,0.25)]"
              style={{ '--split': `${splitPosition}%` }}
            >
              <div className="relative aspect-[16/10] w-full">
                <img
                  alt={`${activeProject.title} before`}
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.src = activeProject.fallbackBefore
                  }}
                  src={activeProject.beforeImage}
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: 'var(--split)' }}
                >
                  <img
                    alt={`${activeProject.title} after`}
                    className="h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.src = activeProject.fallbackAfter
                    }}
                    src={activeProject.afterImage}
                  />
                </div>

                <div
                  className="pointer-events-none absolute inset-y-0 z-20 w-px bg-white/80"
                  style={{ left: 'var(--split)' }}
                >
                  <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-black/65 shadow-[0_0_35px_rgba(255,255,255,0.35)] backdrop-blur-sm" />
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    Drag
                  </div>
                </div>

                <div className="pointer-events-none absolute left-5 top-5 rounded-full bg-black/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/90">
                  Before
                </div>
                <div className="pointer-events-none absolute right-5 top-5 rounded-full bg-black/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/90">
                  After
                </div>

                <input
                  aria-label="Before and after comparison slider"
                  className="absolute inset-0 z-30 h-full w-full cursor-ew-resize appearance-none opacity-0"
                  max={90}
                  min={10}
                  onChange={(event) => updateSplitPosition(Number(event.target.value))}
                  type="range"
                  value={splitPosition}
                />
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h3 className="before-after-meta text-[clamp(1.8rem,3vw,3rem)] font-medium leading-none tracking-tight">
                  {activeProject.title}
                </h3>
                <p className="before-after-meta mt-2 text-sm uppercase tracking-[0.12em] text-white/65">
                  {activeProject.subtitle} • {activeProject.location}
                </p>
                <p className="before-after-meta mt-3 max-w-2xl text-base text-white/75">
                  Perfect for showcasing timber frame upgrades, aluminium frame upgrades, frosted
                  glass examples, and step-by-step retrofit process outcomes.
                </p>
              </div>
              <Link
                className="before-after-meta inline-flex rounded-full border border-white px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-white hover:text-black"
                to="/works"
              >
                View all projects
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="process-section bg-[#f4f4f4] py-20 text-[#101010] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="process-reveal text-xs uppercase tracking-[0.18em] text-black/65">How It Works</p>
            <h2 className="process-reveal text-[clamp(1.9rem,4.5vw,4.2rem)] font-semibold leading-[0.95] tracking-tight">
              A simple retrofit process from measure to completion.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <div className="process-reveal parallax-card rounded-2xl border border-black/15 bg-white p-5" key={step}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-black/55">
                  Step {index + 1}
                </p>
                <p className="text-base font-medium leading-snug">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="choose-section bg-black py-20 text-white sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="choose-reveal text-xs uppercase tracking-[0.18em] text-white/70">Why Choose Us</p>
            <h2 className="choose-reveal text-[clamp(1.9rem,4.5vw,4.2rem)] font-semibold leading-[0.95] tracking-tight">
              Clear Choice for Comfort.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseItems.map((item) => (
              <div
                className="choose-reveal parallax-card rounded-xl border border-white/20 bg-white/5 p-4 text-base leading-snug text-white/90"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-section bg-[#efefef] py-20 text-[#101010] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="review-reveal text-xs uppercase tracking-[0.18em] text-black/65">Reviews</p>
            <h2 className="review-reveal text-[clamp(1.9rem,4.5vw,4.2rem)] font-semibold leading-[0.95] tracking-tight">
              What clients say after retrofit upgrades.
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {reviewItems.map((review) => (
              <article className="review-reveal parallax-card rounded-2xl border border-black/12 bg-white p-6" key={review.person}>
                <p className="text-lg leading-relaxed text-black/80">"{review.quote}"</p>
                <p className="mt-5 text-sm font-medium uppercase tracking-[0.1em] text-black/55">
                  {review.person}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section bg-white py-20 text-[#101010] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="faq-reveal text-xs uppercase tracking-[0.18em] text-black/65">FAQ</p>
            <h2 className="faq-reveal text-[clamp(1.9rem,4.5vw,4.2rem)] font-semibold leading-[0.95] tracking-tight">
              Answers to common double glazing questions.
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {faqItems.map((faq) => (
              <div className="faq-reveal parallax-card rounded-xl border border-black/12 px-5 py-4 text-base font-medium" key={faq}>
                {faq}
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              className="faq-reveal inline-flex rounded-full border border-black px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-black hover:text-white"
              to="/services"
            >
              View full FAQ
            </Link>
          </div>
        </div>
      </section>

      <section className="areas-section bg-[#101010] py-20 text-white sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="area-reveal text-xs uppercase tracking-[0.18em] text-white/70">Service Areas</p>
            <h2 className="area-reveal text-[clamp(1.9rem,4.5vw,4.2rem)] font-semibold leading-[0.95] tracking-tight">
              Servicing ACT and surrounding NSW regions.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((area) => (
              <div
                className="area-reveal parallax-card rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-medium uppercase tracking-[0.08em]"
                key={area}
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta-section bg-[#ececec] py-16 text-[#101010] sm:py-20">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="rounded-2xl bg-black p-8 text-white sm:p-10 lg:p-12">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="space-y-3">
                <p className="final-cta-reveal text-xs uppercase tracking-[0.18em] text-white/70">
                  Free Quote
                </p>
                <h2 className="final-cta-reveal text-[clamp(2rem,4.2vw,4rem)] font-semibold leading-[0.95] tracking-tight">
                  Book your free measure and quote today.
                </h2>
                <p className="final-cta-reveal max-w-2xl text-lg text-white/80">
                  We upgrade your existing windows with less disruption, better thermal comfort, and
                  long-term value.
                </p>
              </div>
              <div className="final-cta-reveal flex flex-wrap gap-3">
                <Link
                  className="rounded-full border border-white px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-white hover:text-black"
                  to="/contact"
                >
                  Get Free Quote
                </Link>
                <a
                  className="rounded-full border border-white/70 px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-white hover:text-black"
                  href="tel:0497182848"
                >
                  Call 0497 182 848
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-32 w-32 items-center justify-center rounded-full bg-black/60 text-2xl font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm md:flex"
        ref={cursorRef}
      >
        View
      </div>
    </div>
  )
}
