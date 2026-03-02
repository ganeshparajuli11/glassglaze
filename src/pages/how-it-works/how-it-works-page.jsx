import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'

const steps = [
  {
    id: '01',
    title: 'Free Inspection and Measure',
    text: 'We inspect your existing aluminium or timber windows, note comfort issues, and take precise measurements for retrofit fit.',
    detail: 'Outcome: accurate scope and zero guesswork.',
    image:
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1800&q=80',
  },
  {
    id: '02',
    title: 'Detailed Quotation',
    text: 'You receive a transparent proposal covering glass type, timeline, pricing, and all installation inclusions.',
    detail: 'Outcome: clear plan, no hidden surprises.',
    image:
      'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1800&q=80',
  },
  {
    id: '03',
    title: 'Glass Manufacturing',
    text: 'Your units are manufactured to specification using a 16mm insulated glazing build with performance-focused components.',
    detail: 'Outcome: precision-made glass ready for retrofit.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1800&q=80',
  },
  {
    id: '04',
    title: 'Professional Installation',
    text: 'Our team removes old glass and installs the upgraded units cleanly, with minimal disruption to your daily routine.',
    detail: 'Outcome: fast, tidy, professional execution.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80',
  },
  {
    id: '05',
    title: 'Final Inspection and Completion Certificate',
    text: 'We complete quality checks, confirm operation and finish, and hand over final completion documentation.',
    detail: 'Outcome: verified performance and confidence.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=80',
  },
]

export function HowItWorksPage() {
  const pageRef = useRef(null)
  const [activeStep, setActiveStep] = useState(steps[0].id)

  useEffect(() => {
    if (!pageRef.current) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      gsap.from('.how-hero-reveal', {
        y: 68,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
      })

      gsap.utils.toArray('.story-step').forEach((stepElement) => {
        const image = stepElement.querySelector('[data-step-image]')
        const content = stepElement.querySelector('[data-step-content]')
        const stepId = stepElement.getAttribute('data-step-id')

        gsap.from(stepElement, {
          y: 84,
          autoAlpha: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stepElement,
            start: 'top 82%',
          },
        })

        if (content) {
          gsap.from(content, {
            x: -36,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stepElement,
              start: 'top 78%',
            },
          })
        }

        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -12, scale: 1.08 },
            {
              yPercent: 12,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: stepElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        }

        ScrollTrigger.create({
          trigger: stepElement,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => {
            if (stepId) setActiveStep(stepId)
          },
          onEnterBack: () => {
            if (stepId) setActiveStep(stepId)
          },
        })
      })
    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div className="bg-[#f7f7f7] pt-28 text-[#101010] sm:pt-32" ref={pageRef}>
      <section className="mx-auto max-w-[1700px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <p className="how-hero-reveal text-xs uppercase tracking-[0.18em] text-black/65">How It Works</p>
        <h1 className="how-hero-reveal mt-4 max-w-5xl text-[clamp(2.2rem,6vw,5.4rem)] font-semibold leading-[0.93] tracking-tight">
          Simple and transparent retrofit process from start to finish.
        </h1>
        <p className="how-hero-reveal mt-5 max-w-3xl text-lg leading-relaxed text-black/72">
          Follow the full storyboard below. Each phase explains what happens, why it matters, and what
          you receive at the end of that step.
        </p>
      </section>

      <section className="mx-auto grid max-w-[1700px] gap-8 px-5 pb-16 sm:px-8 lg:grid-cols-[240px_1fr] lg:px-12 lg:pb-20">
        <aside className="hidden lg:block">
          <div className="sticky top-32 rounded-2xl border border-black/12 bg-white p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-black/60">Story Progress</p>
            <div className="mt-4 grid gap-2">
              {steps.map((step) => (
                <div
                  className={[
                    'rounded-lg px-3 py-2 text-xs uppercase tracking-[0.1em] transition',
                    activeStep === step.id ? 'bg-black text-white' : 'bg-black/5 text-black/65',
                  ].join(' ')}
                  key={step.id}
                >
                  Step {step.id}
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <article
              className="story-step grid gap-5 rounded-2xl border border-black/12 bg-white p-4 sm:p-5 lg:grid-cols-2 lg:gap-6 lg:p-6"
              data-step-id={step.id}
              key={step.id}
            >
              <div
                className={[
                  'overflow-hidden rounded-xl bg-black',
                  index % 2 === 1 ? 'lg:order-2' : '',
                ].join(' ')}
              >
                <img
                  alt={step.title}
                  className="h-72 w-full object-cover sm:h-80 lg:h-full"
                  data-step-image
                  src={step.image}
                />
              </div>
              <div className="flex flex-col justify-center space-y-3" data-step-content>
                <p className="text-xs uppercase tracking-[0.16em] text-black/58">Step {step.id}</p>
                <h2 className="text-[clamp(1.5rem,2.8vw,2.6rem)] font-semibold leading-tight tracking-tight">
                  {step.title}
                </h2>
                <p className="text-base leading-relaxed text-black/74">{step.text}</p>
                <p className="text-sm font-medium uppercase tracking-[0.1em] text-black/62">{step.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            className="inline-flex rounded-full border border-black px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-black hover:text-white"
            to="/contact"
          >
            Get Free Quote
          </Link>
          <a
            className="inline-flex rounded-full border border-black/40 px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-black hover:text-white"
            href="tel:0497182848"
          >
            Call 0497 182 848
          </a>
        </div>
      </section>
    </div>
  )
}
