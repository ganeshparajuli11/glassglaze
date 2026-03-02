import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

const additionalServices = [
  {
    title: 'Urgent Double Glazed Window Replacement and Repairs',
    description:
      'Fast response support for damaged or failed double glazed units with clean replacement outcomes.',
    image:
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Vacuum Glass Solutions',
    description:
      'Advanced glass performance options for high thermal insulation where slim profile matters.',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Double Glazed Doors',
    description:
      'Door glazing upgrades for better comfort, reduced noise ingress, and stronger visual finish.',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Frosted and Privacy Glass',
    description:
      'Privacy-focused glazing options ideal for bathrooms, street-facing windows, and feature zones.',
    image:
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Tinted Glass',
    description:
      'Reduce glare and heat load while maintaining a modern facade aesthetic across the property.',
    image:
      'https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&w=1600&q=80',
  },
]

const servicePillars = [
  'Retrofit specialists (no full frame demolition)',
  'Competitive pricing',
  'Locally manufactured products',
  'AS1288 compliant installations',
  'Professional workmanship and clean finish',
  '10-year written warranty',
]

const glassSpecs = [
  '16mm total thickness',
  '4mm toughened glass',
  '8mm argon gas spacer',
  '4mm Low-E toughened glass',
]

export function ServicesPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    if (!pageRef.current) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      gsap.from('.service-hero-reveal', {
        y: 68,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
      })

      gsap.fromTo(
        '.service-hero-bg',
        { scale: 1.12, yPercent: -8 },
        {
          scale: 1,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.service-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.from('.retrofit-reveal', {
        y: 54,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.retrofit-section',
          start: 'top 83%',
        },
      })

      gsap.utils.toArray('.service-card').forEach((card, index) => {
        const image = card.querySelector('[data-service-image]')

        gsap.from(card, {
          y: 72,
          autoAlpha: 0,
          duration: 0.9,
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

      gsap.from('.pillar-reveal', {
        y: 48,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: {
          trigger: '.pillars-section',
          start: 'top 84%',
        },
      })

      gsap.from('.service-cta-reveal', {
        y: 48,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.service-cta',
          start: 'top 84%',
        },
      })
    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div className="bg-[#f2f2f2] text-[#101010]" ref={pageRef}>
      <section className="service-hero relative min-h-[86vh] overflow-hidden bg-black text-white">
        <img
          alt="Services hero"
          className="service-hero-bg absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&w=2000&q=80"
        />
        <div className="absolute inset-0 bg-black/58" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(255,110,40,0.2),transparent_42%)]" />

        <div className="relative z-10 mx-auto flex min-h-[86vh] max-w-[1700px] flex-col justify-end gap-8 px-5 pb-14 pt-30 sm:px-8 lg:px-12 lg:pb-18">
          <p className="service-hero-reveal text-xs uppercase tracking-[0.18em] text-white/70">Services</p>
          <h1 className="service-hero-reveal max-w-[1000px] text-[clamp(2.6rem,8vw,8rem)] font-semibold leading-[0.9] tracking-tight">
            Double Glazing Retrofit Services Built for Canberra Conditions.
          </h1>
          <p className="service-hero-reveal max-w-2xl text-lg leading-relaxed text-white/82">
            We upgrade your existing windows and doors with high-performance glazing, without full
            replacement of your frames.
          </p>
        </div>
      </section>

      <section className="retrofit-section py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="space-y-5">
              <p className="retrofit-reveal text-xs uppercase tracking-[0.18em] text-black/65">
                Main Service
              </p>
              <h2 className="retrofit-reveal text-[clamp(2rem,4.8vw,4.2rem)] font-semibold leading-[0.95] tracking-tight">
                Double Glazing Retrofit for Existing Frames
              </h2>
              <p className="retrofit-reveal max-w-2xl text-lg leading-relaxed text-black/72">
                We retrofit double glazed units into your existing aluminium or timber frames, keeping
                your structure intact while significantly improving comfort and efficiency.
              </p>
              <div className="retrofit-reveal grid gap-3 text-base text-black/78 sm:grid-cols-2">
                <p className="rounded-xl border border-black/12 bg-white p-4">Lower cost than full replacement</p>
                <p className="rounded-xl border border-black/12 bg-white p-4">Preserves architectural elegance</p>
                <p className="rounded-xl border border-black/12 bg-white p-4">Faster installation</p>
                <p className="rounded-xl border border-black/12 bg-white p-4">Less mess and disruption</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="retrofit-reveal overflow-hidden rounded-2xl bg-black">
                <img
                  alt="Retrofit service visual"
                  className="h-[56svh] min-h-[380px] w-full object-cover"
                  src="https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=1600&q=80"
                />
              </div>
              <div className="retrofit-reveal rounded-2xl border border-black/12 bg-white p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-black/58">Glass Specification</p>
                <ul className="mt-3 space-y-2 text-base text-black/78">
                  {glassSpecs.map((spec) => (
                    <li key={spec}>• {spec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0f0f0f] py-18 text-white sm:py-22 lg:py-24">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="retrofit-reveal text-xs uppercase tracking-[0.18em] text-white/70">
              Additional Services
            </p>
            <h2 className="retrofit-reveal text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[0.95] tracking-tight">
              Complete glazing services for privacy, repairs, and performance.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service, index) => (
              <article
                className={[
                  'service-card space-y-4 rounded-2xl border border-white/16 bg-white/5 p-4',
                  index % 3 === 1 ? 'lg:mt-10' : '',
                ].join(' ')}
                key={service.title}
              >
                <div className="overflow-hidden rounded-xl bg-black">
                  <img
                    alt={service.title}
                    className="h-64 w-full object-cover"
                    data-service-image
                    src={service.image}
                  />
                </div>
                <h3 className="text-2xl font-medium leading-tight tracking-tight">{service.title}</h3>
                <p className="text-base leading-relaxed text-white/78">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pillars-section py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="pillar-reveal text-xs uppercase tracking-[0.18em] text-black/65">Why Everest</p>
            <h2 className="pillar-reveal text-[clamp(1.9rem,4.2vw,3.8rem)] font-semibold leading-[0.95] tracking-tight">
              Reliable, local, and quality-first service delivery.
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {servicePillars.map((pillar) => (
              <div
                className="pillar-reveal rounded-xl border border-black/12 bg-white p-4 text-base leading-snug text-black/80"
                key={pillar}
              >
                {pillar}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-cta bg-black py-14 text-white sm:py-16">
        <div className="mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-3">
              <p className="service-cta-reveal text-xs uppercase tracking-[0.18em] text-white/70">Free Quote</p>
              <h2 className="service-cta-reveal text-[clamp(2rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-tight">
                Book your free measure and quote today.
              </h2>
              <p className="service-cta-reveal max-w-2xl text-lg text-white/78">
                Tell us your service requirement and we will provide a practical recommendation and
                transparent quotation.
              </p>
            </div>
            <div className="service-cta-reveal flex flex-wrap gap-3">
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
      </section>
    </div>
  )
}
