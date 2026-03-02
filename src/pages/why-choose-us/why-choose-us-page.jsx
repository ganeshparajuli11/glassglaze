import { Link } from 'react-router-dom'

const reasons = [
  'Retrofit specialists (not full demolition replacement)',
  'Competitive pricing',
  'Local ACT business',
  'Fast lead times',
  'Locally manufactured product',
  'Eco friendly approach',
  'High quality materials',
  'Strong 10-year warranty',
  'Professional and clean finish',
]

export function WhyChooseUsPage() {
  return (
    <div className="bg-black pt-28 text-white sm:pt-32">
      <section className="mx-auto max-w-[1700px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <p className="text-xs uppercase tracking-[0.18em] text-white/70">Why Choose Everest</p>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[0.95] tracking-tight">
          Honest, reliable, economic, and local.
          <br />
          Clear Choice for Comfort.
        </h1>
      </section>

      <section className="mx-auto max-w-[1700px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-20">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div className="rounded-xl border border-white/20 bg-white/5 p-4 text-base leading-snug text-white/88" key={reason}>
              {reason}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            className="inline-flex rounded-full border border-white px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-white hover:text-black"
            to="/contact"
          >
            Get Free Quote
          </Link>
          <a
            className="inline-flex rounded-full border border-white/60 px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-white hover:text-black"
            href="tel:0497182848"
          >
            Call Now
          </a>
        </div>
      </section>
    </div>
  )
}
