"use client";

import React from "react";
import { siteConfig, JourneyStep } from "@/site.config";
import { Clock, Shield, CheckCircle2, ArrowRight } from "lucide-react";

export function PatientJourney() {
  return (
    <section id="guide" className="py-20 lg:py-28 bg-brand-neutral border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
            <span className="w-6 h-[1.5px] bg-brand-green" />
            <span>Patient Experience</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
            From your first call to your follow-up.
          </h2>
          <p className="text-base text-brand-ink/80 leading-relaxed font-normal">
            A simple, four-step journey designed so you always know what to expect. No confusing clinical terms, no surprise fees, and no rushed appointments.
          </p>
        </div>

        {/* 4-Step Editorial Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {siteConfig.journeySteps.map((item: JourneyStep, idx: number) => (
            <div
              key={item.step}
              className="relative p-6 sm:p-7 rounded-xl bg-white border border-brand-border shadow-xs flex flex-col justify-between transition-all hover:border-brand-green/30"
            >
              <div>
                {/* Step Number + Subtitle Header */}
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-brand-border/70">
                  <span className="font-serif text-3xl sm:text-4xl text-brand-green font-light">
                    {item.step}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-brand-sage text-brand-green">
                    {item.subtitle}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl text-brand-ink mb-2.5 font-normal leading-snug">
                  {item.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed mb-6 font-normal">
                  {item.summary}
                </p>

                {/* Clear Step Details */}
                <ul className="space-y-2.5 text-xs text-brand-ink/80">
                  {item.details.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-clay shrink-0 mt-1.5" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Reassurance */}
              <div className="mt-8 pt-4 border-t border-brand-border/60 text-[11px] text-brand-muted flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-brand-green shrink-0" strokeWidth={1.5} />
                <span>Zero pressure to begin same day</span>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Callout Strip */}
        <div className="mt-12 p-6 sm:p-7 rounded-xl bg-white border border-brand-border shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
            <p className="text-xs sm:text-sm text-brand-ink font-medium leading-relaxed">
              Diagnostic consultation fee is ₹1,000 (includes digital intraoral 3D scan and written treatment options). Fully adjusted against your treatment upon start.
            </p>
          </div>
          <a
            href="#book"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-brand-green hover:text-brand-green-hover transition-colors whitespace-nowrap"
          >
            <span>Book Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
