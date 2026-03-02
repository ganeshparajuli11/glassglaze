import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const trustItems = [
  'Fully Insured',
  'AS1288 Compliant',
  'Australian Standard Glass',
  '10-Year Warranty',
  'Completion Certificate',
]

export function ContactPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    if (!pageRef.current) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      gsap.from('.contact-hero-reveal', {
        y: 56,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
      })

      gsap.from('.contact-card-reveal', {
        y: 64,
        autoAlpha: 0,
        duration: 0.95,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.contact-main',
          start: 'top 84%',
        },
      })
    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div className="bg-[#f1f1f1] pt-28 text-[#101010] sm:pt-32" ref={pageRef}>
      <section className="mx-auto max-w-[1700px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <p className="contact-hero-reveal text-xs uppercase tracking-[0.18em] text-black/65">
          Contact / Free Quote
        </p>
        <h1 className="contact-hero-reveal mt-4 max-w-5xl text-[clamp(2.3rem,6.5vw,5.6rem)] font-semibold leading-[0.93] tracking-tight">
          Get a clear quote for retrofit double glazing in Canberra and ACT.
        </h1>
        <p className="contact-hero-reveal mt-5 max-w-3xl text-lg leading-relaxed text-black/72">
          Tell us about your windows, and we will provide a practical recommendation, transparent
          pricing, and the fastest path to better comfort.
        </p>
      </section>

      <section className="contact-main mx-auto max-w-[1700px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-20">
        <div className="grid gap-6 xl:grid-cols-[1.05fr_1.4fr]">
          <div className="space-y-6">
            <article className="contact-card-reveal rounded-2xl border border-black/12 bg-white p-6">
              <p className="text-sm uppercase tracking-[0.12em] text-black/55">Direct Contact</p>
              <div className="mt-4 space-y-3 text-base text-black/78">
                <p>
                  Phone:
                  {' '}
                  <a className="font-medium hover:underline" href="tel:0497182848">
                    0497 182 848
                  </a>
                  {' / '}
                  <a className="font-medium hover:underline" href="tel:0415402177">
                    0415 402 177
                  </a>
                </p>
                <p>
                  Email:
                  {' '}
                  <a className="font-medium hover:underline" href="mailto:info@everestdoubleglazing.au">
                    info@everestdoubleglazing.au
                  </a>
                </p>
                <p>Website: www.everestdoubleglazing.au</p>
                <p>Warehouse: 1/30 Tantalum Street, Beard ACT</p>
              </div>
            </article>

            <article className="contact-card-reveal rounded-2xl border border-black/12 bg-white p-6">
              <p className="text-sm uppercase tracking-[0.12em] text-black/55">Trust and Compliance</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {trustItems.map((item) => (
                  <div
                    className="rounded-lg border border-black/12 bg-[#f8f8f8] px-3 py-2 text-xs font-medium uppercase tracking-[0.08em] text-black/75"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </article>

            <article className="contact-card-reveal rounded-2xl border border-black/12 bg-black p-6 text-white">
              <p className="text-sm uppercase tracking-[0.12em] text-white/70">Need urgent help?</p>
              <p className="mt-2 text-xl leading-tight">Call now for urgent replacement and repair requests.</p>
              <a
                className="mt-5 inline-flex rounded-full border border-white px-5 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-white hover:text-black"
                href="tel:0497182848"
              >
                Call 0497 182 848
              </a>
            </article>
          </div>

          <article className="contact-card-reveal rounded-2xl border border-black/12 bg-white p-6 sm:p-7">
            <p className="text-sm uppercase tracking-[0.12em] text-black/55">Free Quote Form</p>
            <form className="mt-5 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm">
                  <span className="text-black/72">Full Name</span>
                  <input
                    className="rounded-lg border border-black/14 bg-[#f7f7f7] px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:bg-white"
                    placeholder="Your full name"
                    type="text"
                  />
                </label>
                <label className="grid gap-1.5 text-sm">
                  <span className="text-black/72">Phone Number</span>
                  <input
                    className="rounded-lg border border-black/14 bg-[#f7f7f7] px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:bg-white"
                    placeholder="0497..."
                    type="tel"
                  />
                </label>
              </div>

              <label className="grid gap-1.5 text-sm">
                <span className="text-black/72">Email Address</span>
                <input
                  className="rounded-lg border border-black/14 bg-[#f7f7f7] px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:bg-white"
                  placeholder="you@example.com"
                  type="email"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm">
                  <span className="text-black/72">Service Required</span>
                  <select className="rounded-lg border border-black/14 bg-[#f7f7f7] px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:bg-white">
                    <option>Double Glazing Retrofit</option>
                    <option>Urgent Replacement / Repairs</option>
                    <option>Vacuum Glass</option>
                    <option>Double Glazed Doors</option>
                    <option>Frosted / Privacy Glass</option>
                    <option>Tinted Glass</option>
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm">
                  <span className="text-black/72">Property Location</span>
                  <input
                    className="rounded-lg border border-black/14 bg-[#f7f7f7] px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:bg-white"
                    placeholder="Canberra / ACT / NSW"
                    type="text"
                  />
                </label>
              </div>

              <label className="grid gap-1.5 text-sm">
                <span className="text-black/72">Project Details</span>
                <textarea
                  className="min-h-28 rounded-lg border border-black/14 bg-[#f7f7f7] px-4 py-3 text-sm outline-none transition focus:border-black/40 focus:bg-white"
                  placeholder="Tell us about your existing frames, issues (noise/heat), and timeline."
                />
              </label>

              <label className="grid gap-1.5 text-sm">
                <span className="text-black/72">Upload Photos (optional)</span>
                <input
                  className="rounded-lg border border-dashed border-black/22 bg-[#fafafa] px-4 py-3 text-sm"
                  multiple
                  type="file"
                />
              </label>

              <div className="flex flex-wrap gap-3 pt-2">
                <button className="inline-flex rounded-full border border-black px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] transition hover:bg-black hover:text-white">
                  Submit Quote Request
                </button>
                <a
                  className="inline-flex rounded-full border border-black/35 px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] transition hover:bg-black hover:text-white"
                  href="tel:0497182848"
                >
                  Call Instead
                </a>
              </div>
            </form>
          </article>
        </div>
      </section>
    </div>
  )
}
