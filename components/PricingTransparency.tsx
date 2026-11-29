"use client";

import React from "react";
import { CreditCard, FileCheck2, Info } from "lucide-react";

const PRICING_DATA = {
  note: "Every patient receives an itemized, written cost breakdown before any procedure begins. Zero hidden chair fees or surprise add-ons.",
  consultationFee: "₹1,000",
  consultationDetails:
    "Fully adjusted against your treatment cost on commencement. Includes comprehensive oral health review, low-radiation intraoral 3D scan, and written treatment options.",
  emiSupport:
    "Treatment plans above ₹10,000 qualify for 0% No-Cost EMI across 3–12 months via leading bank partners. No processing fee.",
  insuranceHelp:
    "Our team assists with dental insurance reimbursement paperwork and direct billing support for major corporate health plans.",
  items: [
    {
      procedure: "Initial Consultation & 3D Scan",
      startingPrice: "₹1,000",
      description: "Unhurried 45-minute consultation, clinical examination, and low-dose intraoral 3D scan.",
      includes: "Written treatment plan, oral health report",
    },
    {
      procedure: "Dental Implants",
      startingPrice: "From ₹32,000",
      description: "Swiss/German titanium implant placement with digital surgical planning and ceramic crown restoration.",
      includes: "Manufacturer warranty passport, surgical guide",
    },
    {
      procedure: "Root Canal Treatment",
      startingPrice: "From ₹6,500",
      description: "Microscope-assisted single-sitting rotary RCT with computer-regulated painless anaesthesia.",
      includes: "Post-treatment X-ray, zirconia crown consultation",
    },
    {
      procedure: "Smile Design & Veneers",
      startingPrice: "From ₹14,000 / tooth",
      description: "Custom minimal-prep E-max porcelain veneers calibrated to your facial features and skin tone.",
      includes: "Digital smile preview, shade matching session",
    },
    {
      procedure: "Clear Aligners",
      startingPrice: "From ₹65,000",
      description: "Full digital clear aligner course including 3D treatment simulation and bi-monthly monitoring.",
      includes: "3D digital treatment preview, retainers",
    },
    {
      procedure: "Teeth Cleaning & Whitening",
      startingPrice: "From ₹9,000",
      description: "Ultrasonic tartar removal combined with enamel-safe active oxygen whitening (4–7 shade lift).",
      includes: "Desensitizing gel, home maintenance kit",
    },
    {
      procedure: "Preventive & Family Dentistry",
      startingPrice: "From ₹2,500",
      description: "Fear-free pediatric visit, cavity screening, fluoride therapy, and family oral health guidance.",
      includes: "Oral hygiene coaching, fluoride treatment",
    },
  ],
};

export function PricingTransparency() {
  const pricing = PRICING_DATA;

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-brand-sage border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
            <span className="w-6 h-[1.5px] bg-brand-green" />
            <span>Transparent Information</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
            Know what to expect before treatment.
          </h2>
          <p className="text-base text-brand-ink/80 leading-relaxed font-normal">
            {pricing.note}
          </p>
        </div>

        {/* Consultation Highlight Box */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-brand-border shadow-xs mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-brand-sage text-brand-green font-serif font-bold text-lg flex items-center justify-center shrink-0">
              ₹
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-serif text-xl sm:text-2xl text-brand-green font-normal">
                  Initial Consultation &amp; 3D Scan
                </h3>
                <span className="font-semibold text-base sm:text-lg text-brand-clay font-serif">
                  {pricing.consultationFee}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted max-w-2xl leading-relaxed">
                {pricing.consultationDetails}
              </p>
            </div>
          </div>

          <a
            href="#book"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-semibold uppercase tracking-wider rounded-md whitespace-nowrap transition-colors self-start md:self-auto"
          >
            Schedule Consult
          </a>
        </div>

        {/* Clean Table-Like Structure */}
        <div className="rounded-2xl border border-brand-border bg-white overflow-hidden shadow-subtle">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-border bg-brand-warm-white text-[11px] uppercase tracking-wider text-brand-green font-semibold">
                  <th className="py-4 px-6 w-1/3">Clinical Treatment</th>
                  <th className="py-4 px-6 w-1/2">Scope &amp; What is Included</th>
                  <th className="py-4 px-6 text-right w-1/6">Starting Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-sm">
                {pricing.items.map((item, index: number) => (
                  <tr
                    key={index}
                    className="hover:bg-brand-sage/30 transition-colors duration-150"
                  >
                    <td className="py-4 px-6 font-medium text-brand-ink align-top">
                      <div className="font-serif text-base text-brand-green font-normal">{item.procedure}</div>
                    </td>
                    <td className="py-4 px-6 text-brand-muted text-xs leading-relaxed align-top">
                      <p>{item.description}</p>
                      <span className="inline-block mt-1 font-medium text-brand-green">
                        Includes: {item.includes}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right font-serif text-base font-semibold text-brand-green align-top whitespace-nowrap">
                      {item.startingPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked List */}
          <div className="md:hidden divide-y divide-brand-border">
            {pricing.items.map((item, index: number) => (
              <div key={index} className="p-5 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-base text-brand-green font-normal leading-snug">
                    {item.procedure}
                  </h3>
                  <span className="font-serif text-sm font-semibold text-brand-green shrink-0 bg-brand-sage px-2.5 py-1 rounded-md">
                    {item.startingPrice}
                  </span>
                </div>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {item.description}
                </p>
                <div className="text-[11px] text-brand-green font-medium pt-0.5">
                  Includes: {item.includes}
                </div>
              </div>
            ))}
          </div>

          {/* Table Footer: EMI & Insurance Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-brand-border border-t border-brand-border bg-brand-warm-white p-6 sm:p-7 text-xs text-brand-muted gap-6 md:gap-0">
            <div className="flex items-start gap-3.5 md:pr-6">
              <CreditCard className="w-5 h-5 text-brand-green shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-semibold text-brand-ink mb-1 uppercase tracking-wider text-[11px]">
                  0% No-Cost EMI Available
                </p>
                <p className="leading-relaxed">
                  {pricing.emiSupport}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:pl-6">
              <FileCheck2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-semibold text-brand-ink mb-1 uppercase tracking-wider text-[11px]">
                  Insurance Documentation Support
                </p>
                <p className="leading-relaxed">
                  {pricing.insuranceHelp}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Disclaimer */}
        <div className="mt-6 flex items-start gap-2.5 text-xs text-brand-muted/80 max-w-3xl">
          <Info className="w-4 h-4 shrink-0 text-brand-green mt-0.5" />
          <p className="leading-relaxed">
            Please note: Displayed prices are baseline starting guidelines. Every patient has unique bone anatomy, root complexity, and oral health factors. You will receive an exact written quote following your comprehensive 3D diagnostic scan before beginning any care.
          </p>
        </div>
      </div>
    </section>
  );
}
