import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

const headlineReviews = [
  {
    quote:
      'Noise from outside reduced significantly and winter heating feels more effective after the retrofit.',
    person: 'Priya S. • Canberra',
    profile: 'Homeowner',
    avatar: 'https://i.pravatar.cc/120?img=47',
    tag: 'Noise Reduction',
  },
  {
    quote:
      'Professional team, clear communication, and clean installation. The home feels warmer immediately.',
    person: 'James L. • Belconnen',
    profile: 'Homeowner',
    avatar: 'https://i.pravatar.cc/120?img=12',
    tag: 'Winter Warmth',
  },
  {
    quote:
      'Excellent value compared to full window replacement. Great result and tidy finish.',
    person: 'Mina T. • Queanbeyan',
    profile: 'Homeowner',
    avatar: 'https://i.pravatar.cc/120?img=32',
    tag: 'Value and Finish',
  },
]

const supportReviews = [
  {
    quote:
      'The retrofit process was straightforward and much less disruptive than we expected.',
    person: 'Rohan K. • Gungahlin',
    profile: 'Homeowner',
    avatar: 'https://i.pravatar.cc/120?img=15',
  },
  {
    quote: 'We noticed less condensation and better room comfort within days.',
    person: 'Amelia R. • Woden',
    profile: 'Homeowner',
    avatar: 'https://i.pravatar.cc/120?img=5',
  },
  {
    quote: 'The quote was clear and the installation was completed on schedule.',
    person: 'Daniel P. • Tuggeranong',
    profile: 'Homeowner',
    avatar: 'https://i.pravatar.cc/120?img=21',
  },
  {
    quote: 'Very happy with the result. The upgraded windows look premium and modern.',
    person: 'Sara M. • ACT',
    profile: 'Homeowner',
    avatar: 'https://i.pravatar.cc/120?img=36',
  },
]

const reviewStats = [
  { value: '5★', label: 'average satisfaction trend' },
  { value: '40%', label: 'reported thermal comfort uplift' },
  { value: '3x', label: 'most-cited outcome: quieter rooms' },
]

export function ReviewsPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    if (!pageRef.current) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      gsap.from('.reviews-hero-reveal', {
        y: 72,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
      })

      gsap.fromTo(
        '.reviews-hero-bg',
        { scale: 1.12, yPercent: -8 },
        {
          scale: 1,
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: '.reviews-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.from('.stat-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.reviews-stats',
          start: 'top 84%',
        },
      })

      gsap.utils.toArray('.headline-review-card').forEach((card, index) => {
        const image = card.querySelector('[data-card-bg]')

        gsap.from(card, {
          y: 68,
          autoAlpha: 0,
          duration: 0.9,
          delay: index * 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
          },
        })

        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -10, scale: 1.08 },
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

      gsap.from('.support-review-reveal', {
        y: 52,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: {
          trigger: '.support-reviews',
          start: 'top 84%',
        },
      })
    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div className="bg-[#efefef] pt-28 text-[#101010] sm:pt-32" ref={pageRef}>
      <section className="reviews-hero relative min-h-[70vh] overflow-hidden bg-black text-white">
        <img
          alt="Customer stories background"
          className="reviews-hero-bg absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2000&q=80"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_20%,rgba(255,255,255,0.1),transparent_38%),radial-gradient(circle_at_78%_80%,rgba(255,108,38,0.24),transparent_46%)]" />

        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-[1700px] flex-col justify-end px-5 pb-14 sm:px-8 lg:px-12 lg:pb-18">
          <p className="reviews-hero-reveal text-xs uppercase tracking-[0.18em] text-white/72">Reviews</p>
          <h1 className="reviews-hero-reveal mt-4 max-w-5xl text-[clamp(2.4rem,7vw,6.4rem)] font-semibold leading-[0.92] tracking-tight">
            Real homeowner feedback on warmth, comfort, and quiet.
          </h1>
          <p className="reviews-hero-reveal mt-4 max-w-3xl text-lg leading-relaxed text-white/82">
            These stories show what clients experience after retrofit double glazing upgrades across
            Canberra and surrounding areas.
          </p>
        </div>
      </section>

      <section className="reviews-stats mx-auto max-w-[1700px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {reviewStats.map((stat) => (
            <article className="stat-reveal rounded-2xl border border-black/12 bg-white p-6" key={stat.label}>
              <p className="text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-none tracking-tight">{stat.value}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.12em] text-black/58">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1700px] px-5 pb-14 sm:px-8 lg:px-12 lg:pb-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {headlineReviews.map((review, index) => (
            <article
              className={['headline-review-card relative overflow-hidden rounded-2xl border border-black/12 bg-white p-6', index === 1 ? 'lg:-mt-6' : ''].join(' ')}
              key={review.person}
            >
              <div
                className="absolute inset-0 opacity-18"
                data-card-bg
                style={{
                  background:
                    'radial-gradient(circle at 80% 20%, rgba(255,130,60,0.25), transparent 45%), radial-gradient(circle at 10% 90%, rgba(0,0,0,0.08), transparent 45%)',
                }}
              />
              <div className="relative z-10">
                <p className="inline-flex rounded-full border border-black/12 bg-black/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-black/65">
                  {review.tag}
                </p>
                <p className="mt-4 text-xl leading-relaxed text-black/80">"{review.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <img
                    alt={review.person}
                    className="h-10 w-10 rounded-full border border-black/12 object-cover"
                    src={review.avatar}
                  />
                  <div>
                    <p className="text-sm font-medium text-black/85">{review.person}</p>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-black/55">{review.profile}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="support-reviews bg-[#0f0f0f] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="support-review-reveal text-[clamp(1.8rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-tight">
              More local customer outcomes
            </h2>
            <Link
              className="support-review-reveal inline-flex rounded-full border border-white px-5 py-2 text-xs font-medium uppercase tracking-[0.1em] transition hover:bg-white hover:text-black"
              to="/contact"
            >
              Request your free quote
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {supportReviews.map((review) => (
              <article
                className="support-review-reveal rounded-xl border border-white/20 bg-white/5 p-4"
                key={review.person}
              >
                <p className="text-base leading-relaxed text-white/84">"{review.quote}"</p>
                <div className="mt-4 flex items-center gap-2.5">
                  <img
                    alt={review.person}
                    className="h-8 w-8 rounded-full border border-white/25 object-cover"
                    src={review.avatar}
                  />
                  <div>
                    <p className="text-xs font-medium text-white/90">{review.person}</p>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-white/55">{review.profile}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="h-10 bg-[#efefef] sm:h-14" />
    </div>
  )
}
