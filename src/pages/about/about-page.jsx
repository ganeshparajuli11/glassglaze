import { Link } from 'react-router-dom'

const highlights = [
  'Locally owned and operated in ACT',
  'Warehouse based in Beard ACT',
  'Servicing Canberra and regional NSW',
  'Professional workmanship with 5+ years experience',
  'AS1288 compliant installations',
  '10-year guarantee',
]

export function AboutPage() {
  return (
    <div className="bg-[#f2f2f2] pt-28 text-[#101010] sm:pt-32">
      <section className="mx-auto max-w-[1700px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <p className="text-xs uppercase tracking-[0.18em] text-black/65">About Us</p>
        <h1 className="mt-4 max-w-[1050px] text-[clamp(2.2rem,6.2vw,5.4rem)] font-semibold leading-[0.94] tracking-tight">
          Everest Double Glazing brings warmth, quiet, and sophistication to Canberra homes.
        </h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4 text-lg leading-relaxed text-black/75">
            <p>
              We are a proud Canberra-based company delivering premium double-glazing solutions using
              Australian-made products. Local sourcing means faster lead times and better value.
            </p>
            <p>
              With over 5 years of glazing experience, our team combines craftsmanship, precision, and
              efficiency to provide high-quality outcomes at competitive pricing.
            </p>
            <p>
              We specialise in retrofit double glazing, transforming existing windows without full
              replacement while preserving the original frame character.
            </p>
          </div>
          <div className="rounded-2xl border border-black/12 bg-white p-5">
            <p className="text-sm uppercase tracking-[0.12em] text-black/55">Mission</p>
            <p className="mt-2 text-base leading-relaxed text-black/75">
              Deliver practical, premium retrofit glazing solutions that improve comfort, efficiency,
              and long-term property value.
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.12em] text-black/55">Vision</p>
            <p className="mt-2 text-base leading-relaxed text-black/75">
              Expand trusted retrofit services across ACT, NSW, and Victoria while maintaining honest
              pricing and workmanship standards.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1700px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-20">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((highlight) => (
            <div className="rounded-xl border border-black/12 bg-white p-4 text-base text-black/78" key={highlight}>
              {highlight}
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link
            className="inline-flex rounded-full border border-black px-6 py-2.5 text-sm font-medium uppercase tracking-[0.1em] transition hover:bg-black hover:text-white"
            to="/contact"
          >
            Talk to our team
          </Link>
        </div>
      </section>
    </div>
  )
}
