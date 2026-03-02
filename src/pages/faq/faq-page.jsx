const faqs = [
  {
    q: 'Is retrofit cheaper than full window replacement?',
    a: 'Yes. Retrofit typically costs less because existing frames are retained.',
  },
  {
    q: 'Why is double glazing essential in Canberra winters?',
    a: 'It improves insulation, reduces heat loss, and helps maintain indoor comfort.',
  },
  {
    q: 'How long does installation take?',
    a: 'It varies by project size, but retrofit is generally faster than full replacement.',
  },
  {
    q: 'Do you replace frames?',
    a: 'Primary focus is retrofit into existing aluminium or timber frames.',
  },
  {
    q: 'What areas do you service?',
    a: 'Canberra, Queanbeyan, Googong, Gungahlin, Belconnen, Woden, Tuggeranong, and regional NSW.',
  },
  {
    q: 'What is Low-E glass?',
    a: 'Low-E glass includes a low-emissivity coating to improve thermal efficiency.',
  },
]

export function FaqPage() {
  return (
    <div className="bg-white pt-28 text-[#101010] sm:pt-32">
      <section className="mx-auto max-w-[1700px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <p className="text-xs uppercase tracking-[0.18em] text-black/65">FAQ</p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[0.95] tracking-tight">
          Frequently asked questions about retrofit double glazing.
        </h1>
      </section>

      <section className="mx-auto max-w-[1700px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-20">
        <div className="grid gap-3">
          {faqs.map((faq) => (
            <article className="rounded-xl border border-black/12 bg-[#f7f7f7] p-5" key={faq.q}>
              <h2 className="text-lg font-semibold">{faq.q}</h2>
              <p className="mt-2 text-base leading-relaxed text-black/72">{faq.a}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
