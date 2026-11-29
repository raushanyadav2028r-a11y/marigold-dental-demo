"use client";

import React from "react";
import { siteConfig, JourneyStep } from "@/site.config";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";

export function PatientExperience() {
  return (
    <section id="guide" className="py-14 sm:py-16 lg:py-36 bg-[#F6F3EC] border-b border-brand-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 lg:gap-6 mb-8 lg:mb-20">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
                <span className="w-6 h-[1.5px] bg-brand-green" />
                <span>The Patient Journey</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
                Designed around your comfort.
              </h2>
              <p className="text-base text-brand-ink/80 leading-relaxed font-normal">
                A seamless four-stage clinical pathway. No rushed chairs, no medical jargon, and zero unexpected procedure costs.
              </p>
            </div>

            <div className="text-xs text-brand-muted self-start shrink-0 bg-white/70 px-4 py-2 rounded-full border border-brand-border/60">
              Single-patient operatory scheduling
            </div>
          </div>
        </FadeIn>

        {/* Distinctive Horizontal Editorial Timeline (Continuous Connected Flow) */}
        <div className="relative">
          {/* Continuous Architectural Timeline Track (Desktop) */}
          <div className="hidden lg:block absolute top-[2.2rem] left-8 right-8 h-[1px] bg-brand-green/25 z-0" />

          <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative z-10">
            {siteConfig.journeySteps.map((item: JourneyStep, idx: number) => (
              <StaggerItem key={item.step}>
                <div className="flex flex-col h-full group">
                  {/* Step Node with Connected Dot */}
                  <div className="flex items-center gap-4 mb-3 lg:mb-6">
                    <div className="w-12 h-12 rounded-full bg-white border border-brand-green/30 flex items-center justify-center font-serif text-lg text-brand-green font-normal shadow-xs group-hover:border-brand-clay group-hover:bg-brand-sage transition-colors shrink-0">
                      {item.step}
                    </div>
                    <div className="h-[1px] flex-1 bg-brand-green/20 lg:hidden" />
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-brand-clay lg:hidden">
                      {item.subtitle}
                    </span>
                  </div>

                  {/* Stage Meta (Desktop) */}
                  <div className="hidden lg:flex items-center justify-between text-[11px] uppercase tracking-wider font-semibold text-brand-clay mb-2">
                    <span>{item.subtitle}</span>
                    <span className="text-brand-muted/70 flex items-center gap-1 font-normal lowercase">
                      <Clock className="w-3 h-3 text-brand-green" />
                      {item.duration}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl sm:text-2xl text-brand-green mb-3 font-normal leading-snug group-hover:text-brand-green-hover transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base lg:text-sm text-brand-muted leading-relaxed mb-4 lg:mb-6 font-normal">
                    {item.summary}
                  </p>

                  {/* Key Protocol Points */}
                  <ul className="space-y-2 text-sm lg:text-xs text-brand-ink/80 pt-4 border-t border-brand-border/60 mt-auto">
                    {item.details.slice(0, 2).map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-clay shrink-0 mt-1.5" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Bottom Consultation Reassurance Banner */}
        <div className="mt-9 lg:mt-16 p-4 sm:p-7 rounded-2xl bg-white border border-brand-border shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 text-brand-ink">
            <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-sm sm:text-base text-brand-green">Transparent First Consultation</p>
              <p className="text-xs text-brand-muted mt-0.5">Comprehensive 45-min consult &amp; 3D scan fee is ₹1,000, 100% credited against treatment.</p>
            </div>
          </div>

          <a
            href="#book"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors whitespace-nowrap shadow-xs"
          >
            <span>Book Your Initial Visit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
