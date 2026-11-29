import React from "react";
import { siteConfig } from "@/site.config";
import { MapPin, Phone, Mail, Instagram, ShieldCheck, ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1D19] text-brand-warm-white/90 pt-14 pb-8 lg:pt-20 lg:pb-24 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-brand-warm-white/10">
          {/* Column 1: Clinic Wordmark & Brand Statement (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <span className="font-serif text-2xl sm:text-3xl tracking-tight text-white block font-normal">
              {siteConfig.clinic.name}
            </span>
            <p className="text-xs uppercase tracking-widest text-brand-clay font-bold">
              {siteConfig.clinic.tagline}
            </p>
            <p className="text-sm text-brand-warm-white/75 leading-relaxed max-w-sm font-normal">
              A private boutique dental studio in Bodakdev, Ahmedabad. Thoughtful treatment, honest guidance, and comfortable dental care led by Dr. Ananya Mehta.
            </p>
            <div className="pt-2 text-xs text-brand-warm-white/80 space-y-0.5">
              <p className="font-semibold text-white">{siteConfig.doctor.formalSalutation}</p>
              <p className="text-brand-warm-white/60 text-[11px]">{siteConfig.doctor.registration}</p>
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold mb-4">
              Directory
            </h4>
            <ul className="lg:space-y-3 text-sm text-brand-warm-white/75">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors inline-block max-lg:inline-flex max-lg:min-h-11 max-lg:items-center text-xs uppercase tracking-wider"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#book"
                  className="text-brand-clay hover:underline font-semibold inline-flex max-lg:min-h-11 items-center gap-1 pt-1 text-xs uppercase tracking-wider"
                >
                  <span>Book Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Main Treatments (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold mb-4">
              Treatments
            </h4>
            <ul className="lg:space-y-2.5 text-sm text-brand-warm-white/75">
              {siteConfig.services.map((svc) => (
                <li key={svc.id}>
                  <a
                    href="#treatments"
                    className="hover:text-white transition-colors inline-block max-lg:inline-flex max-lg:min-h-11 max-lg:items-center text-xs"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact, Address & Timings (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold mb-4">
              Studio &amp; Hours
            </h4>
            <div className="space-y-2 text-xs text-brand-warm-white/85 leading-relaxed">
              <p className="font-semibold text-white">{siteConfig.clinic.address.line1}</p>
              <p>{siteConfig.clinic.address.line2}</p>
              <p>{siteConfig.clinic.address.city}, {siteConfig.clinic.address.state} {siteConfig.clinic.address.pincode}</p>
              <p className="text-brand-clay pt-1 font-medium">
                Landmark: {siteConfig.clinic.address.landmark}
              </p>

              <div className="pt-3 space-y-1.5 text-xs border-t border-brand-warm-white/10 mt-3">
                <p>
                  <span className="text-brand-warm-white/60">Phone: </span>
                  <a href={`tel:${siteConfig.clinic.contact.phoneRaw}`} className="hover:text-white font-semibold max-sm:inline-flex max-sm:min-h-11 max-sm:items-center">
                    {siteConfig.clinic.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-brand-warm-white/60">Hours: </span>
                  {siteConfig.clinic.hours.weekdays}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Small Print & Regulatory Disclaimers */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between text-xs text-brand-warm-white/60 gap-4">
          <p>
            © {currentYear} {siteConfig.clinic.name}. {siteConfig.doctor.registration}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-brand-warm-white/90">
              <ShieldCheck className="w-4 h-4 text-brand-clay" strokeWidth={1.75} />
              Class-B Hospital Autoclave Protocol (EN 13060)
            </span>
            <a
              href={siteConfig.clinic.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="inline-grid place-items-center max-lg:size-11 hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      {/* Intentionally Art-Directed Watermark Typography at Baseline */}
      <div className="pt-12 -mb-6 text-center select-none pointer-events-none opacity-[0.035] overflow-hidden">
        <span className="font-serif text-[12vw] uppercase tracking-wider text-white font-light whitespace-nowrap leading-none block">
          MARIGOLD STUDIO
        </span>
      </div>
    </footer>
  );
}
