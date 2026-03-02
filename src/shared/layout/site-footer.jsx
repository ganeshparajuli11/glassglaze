import { NavLink } from 'react-router-dom'

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-[1700px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="space-y-4">
            <p className="text-3xl font-semibold leading-none tracking-tight">Everest</p>
            <p className="text-sm uppercase tracking-[0.16em] text-white/70">Double Glazing</p>
            <p className="max-w-xs text-base leading-relaxed text-white/75">
              Clear Choice for Comfort. Retrofit double glazing specialists for ACT and surrounding
              NSW.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-white/55">Quick Links</p>
            <div className="grid gap-2 text-sm uppercase tracking-[0.08em]">
              <NavLink className="text-white/80 transition hover:text-white" to="/">
                Home
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/about">
                About Us
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/services">
                Services
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/how-it-works">
                How It Works
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/why-choose-us">
                Why Choose Us
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/projects">
                Projects
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/reviews">
                Reviews
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/faq">
                FAQ
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/service-areas">
                Service Areas
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/contact">
                Contact
              </NavLink>
              <NavLink className="text-white/80 transition hover:text-white" to="/legals">
                Legals
              </NavLink>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-white/55">Contact</p>
            <div className="space-y-2 text-sm text-white/80">
              <p>0497 182 848 / 0415 402 177</p>
              <p>info@everestdoubleglazing.au</p>
              <p>1/30 Tantalum Street, Beard ACT</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-white/55">Trust</p>
            <div className="grid gap-2 text-sm text-white/80">
              <p>AS1288 Compliant</p>
              <p>Fully Insured</p>
              <p>Australian Standard Glass</p>
              <p>10-Year Written Warranty</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs uppercase tracking-[0.08em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Everest Double Glazing. All rights reserved.</p>
          <div className="flex gap-4">
            <NavLink className="transition hover:text-white/80" to="/legals">
              Privacy
            </NavLink>
            <NavLink className="transition hover:text-white/80" to="/legals">
              Terms
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
