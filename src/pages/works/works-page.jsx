import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

const projectCategories = [
  'Before and After Photos',
  'Retrofit Process Images',
  'Timber Frame Upgrades',
  'Aluminium Frame Upgrades',
  'Frosted Glass Examples',
]

const featuredProjects = [
  {
    title: 'Timber Frame Comfort Upgrade',
    type: 'Before and After',
    area: 'Canberra',
    image:
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Street Noise Reduction Retrofit',
    type: 'Retrofit Process',
    area: 'Belconnen',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Aluminium Window Thermal Refresh',
    type: 'Aluminium Upgrade',
    area: 'Gungahlin',
    image:
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Frosted Privacy Glass Installation',
    type: 'Frosted Glass',
    area: 'Queanbeyan',
    image:
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Retrofit Upgrade for Winter Warmth',
    type: 'Before and After',
    area: 'Woden',
    image:
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Low-E Double Glazing Replacement',
    type: 'Energy Efficiency',
    area: 'Tuggeranong',
    image:
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1600&q=80',
  },
]

const processGallery = [
  { step: '01', label: 'Inspection and Measure' },
  { step: '02', label: 'Detailed Quotation' },
  { step: '03', label: 'Glass Manufacturing' },
  { step: '04', label: 'Professional Installation' },
  { step: '05', label: 'Completion Certificate' },
]

const trustBadges = [
  'Fully Insured',
  'AS1288 Compliant',
  'Australian Standard Glass',
  '10-Year Written Warranty',
  'Completion Certificate Provided',
]

export function WorksPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    if (!pageRef.current) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      gsap.from('.works-hero-reveal', {
        y: 72,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
      })

      gsap.fromTo(
        '.works-hero-bg',
        { scale: 1.12, yPercent: -8 },
        {
          scale: 1,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.works-hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.from('.category-reveal', {
        y: 48,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: '.works-categories',
          start: 'top 84%',
        },
      })

      gsap.utils.toArray('.work-card').forEach((card, index) => {
        const image = card.querySelector('[data-work-image]')

        gsap.from(card, {
          y: 84,
          autoAlpha: 0,
          duration: 1,
          delay: index * 0.04,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
          },
        })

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
      })

      gsap.from('.process-reveal', {
        y: 50,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.works-process',
          start: 'top 83%',
        },
      })

      gsap.from('.conversion-reveal', {
        y: 50,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: '.works-conversion',
          start: 'top 83%',
        },
      })
    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div className="bg-[#f1f1f1] text-[#101010]" ref={pageRef}>
      <section className="works-hero-section relative min-h-[88vh] overflow-hidden bg-black text-white">
        <img
          alt="Everest works hero"
          className="works-hero-bg absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=2000&q=80"
        />
        <div className="absolute inset-0 bg-black/58" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(255,120,50,0.2),transparent_45%)]" />

        <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-[1700px] flex-col justify-end gap-8 px-5 pb-14 pt-32 sm:px-8 lg:px-12 lg:pb-20">
          <p className="works-hero-reveal text-xs uppercase tracking-[0.18em] text-white/75">
            Projects and Gallery
          </p>
          <h1 className="works-hero-reveal max-w-[1000px] text-[clamp(2.6rem,8.2vw,8.2rem)] font-semibold leading-[0.9] tracking-tight">
            Real Retrofit Transformations Across Canberra and ACT.
          </h1>
          <p className="works-hero-reveal max-w-2xl text-lg leading-relaxed text-white/82">
            Before and after outcomes, installation stages, and finish quality from Everest Double
            Glazing projects.
          </p>
        </div>
      </section>

      <section className="works-categories py-14 sm:py-16">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-3">
            {projectCategories.map((category) => (
              <div
                className="category-reveal rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-black/75"
                key={category}
              >
                {category}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
            {featuredProjects.map((project, index) => (
              <article
                className={['work-card space-y-4', index % 2 === 1 ? 'md:mt-16' : ''].join(' ')}
                key={project.title}
              >
                <div className="group relative overflow-hidden rounded-2xl bg-black">
                  <img
                    alt={project.title}
                    className="h-[55svh] min-h-[360px] w-full object-cover transition duration-700 group-hover:scale-105"
                    data-work-image
                    src={project.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
                  <div className="absolute left-5 top-5 rounded-full bg-black/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white">
                    {project.type}
                  </div>
                </div>
                <div className="space-y-1">
                  <h3 className="text-[clamp(1.6rem,2.8vw,2.8rem)] font-medium leading-none tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm uppercase tracking-[0.1em] text-black/60">
                    {project.area} • Double Glazing Canberra
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="works-process bg-[#0f0f0f] py-18 text-white sm:py-22 lg:py-24">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="process-reveal text-xs uppercase tracking-[0.18em] text-white/70">
              Retrofit Process Gallery
            </p>
            <h2 className="process-reveal text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[0.95] tracking-tight">
              Transparent process from first measure to final certification.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {processGallery.map((item) => (
              <div className="process-reveal rounded-xl border border-white/20 bg-white/5 p-4" key={item.step}>
                <p className="text-xs uppercase tracking-[0.14em] text-white/60">{item.step}</p>
                <p className="mt-2 text-base font-medium leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="works-conversion bg-[#ececec] py-18 sm:py-22 lg:py-24">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="space-y-5">
              <p className="conversion-reveal text-xs uppercase tracking-[0.18em] text-black/65">
                Trust and Results
              </p>
              <h2 className="conversion-reveal text-[clamp(1.9rem,4.2vw,3.8rem)] font-semibold leading-[0.95] tracking-tight">
                Upgrade your existing windows without full replacement.
              </h2>
              <p className="conversion-reveal max-w-2xl text-lg leading-relaxed text-black/72">
                Every project is delivered with high quality materials, clear workmanship standards,
                and documented outcomes.
              </p>
              <div className="conversion-reveal flex flex-wrap gap-3">
                <Link
                  className="rounded-full border border-black px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-black hover:text-white"
                  to="/contact"
                >
                  Get Free Quote
                </Link>
                <a
                  className="rounded-full border border-black/45 px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-black hover:text-white"
                  href="tel:0497182848"
                >
                  Call 0497 182 848
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {trustBadges.map((badge) => (
                <div
                  className="conversion-reveal rounded-xl border border-black/12 bg-white p-4 text-sm font-medium uppercase tracking-[0.08em] text-black/80"
                  key={badge}
                >
                  {badge}
                </div>
              ))}
              <article className="conversion-reveal rounded-xl border border-black/12 bg-white p-5 sm:col-span-2">
                <p className="text-lg leading-relaxed text-black/78">
                  “Professional and clean finish. We felt the difference in winter warmth almost
                  immediately.”
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.12em] text-black/55">
                  Homeowner Review • ACT
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
