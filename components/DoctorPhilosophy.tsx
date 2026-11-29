"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { CheckCircle2, GraduationCap, ShieldCheck, ArrowRight, Building2 } from "lucide-react";

export function DoctorPhilosophy() {
  const { doctor } = siteConfig;

  return (
    <section id="doctor" className="py-20 lg:py-28 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
            <span className="w-6 h-[1.5px] bg-brand-green" />
            <span>Our Doctor & Clinic</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
            Care you can feel confident about.
          </h2>
          <p className="text-base text-brand-ink/80 leading-relaxed font-normal">
            Meet Dr. Ananya Mehta, leading prosthodontist and implantologist at Marigold Dental Studio.
          </p>
        </div>

        {/* Two-Column Grid: Doctor Portrait & Clinic Interior (Left) + Editorial Bio (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Composed Imagery (Doctor Portrait + Secondary Clinic Interior) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Main Doctor Portrait */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-brand-border shadow-elevated bg-brand-warm-white">
              <ImageWithFallback
                src={doctor.portraitImage}
                alt={doctor.portraitAlt}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Secondary Image: Modern Clinic Interior */}
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 relative aspect-[16/10] rounded-xl overflow-hidden border border-brand-border shadow-xs bg-brand-sage">
                <ImageWithFallback
                  src={doctor.clinicInteriorImage}
                  alt={doctor.clinicInteriorAlt}
                  fill
                  sizes="(max-width: 768px) 60vw, 300px"
                  className="object-cover"
                />
              </div>

              {/* Clinic Accreditation Pill */}
              <div className="col-span-5 p-3.5 rounded-xl bg-brand-warm-white border border-brand-border text-xs">
                <span className="text-[10px] uppercase tracking-wider text-brand-clay font-bold block mb-1">
                  Private Studio
                </span>
                <p className="font-semibold text-brand-ink leading-tight">
                  Single Operatory Protocol
                </p>
                <p className="text-[11px] text-brand-muted mt-0.5">
                  Bodakdev, Ahmedabad
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Doctor Introduction, Philosophy & Credentials */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Doctor Identity Header */}
            <div className="border-b border-brand-border pb-6 mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-clay mb-2">
                <span>{doctor.experienceSummary}</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-brand-green mb-2 font-normal">
                {doctor.name}
              </h3>
              <p className="text-base text-brand-ink font-medium">
                {doctor.formalSalutation} · {doctor.title}
              </p>
              <div className="mt-2 inline-flex items-center gap-2 text-xs text-brand-muted bg-brand-sage/70 px-2.5 py-1 rounded-md">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-green" />
                <span>{doctor.registration}</span>
              </div>
            </div>

            {/* Personal Introduction */}
            <p className="text-base sm:text-lg text-brand-ink/85 leading-relaxed font-normal mb-6">
              {doctor.shortIntro}
            </p>

            {/* Treatment Philosophy Bullets */}
            <div className="space-y-3.5 mb-8">
              <h4 className="text-xs uppercase tracking-widest text-brand-green font-bold">
                Our Practice Principles
              </h4>
              <ul className="space-y-3 text-sm text-brand-ink/80">
                {doctor.philosophyBullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Qualifications & University Credentials */}
            <div className="p-5 rounded-xl bg-brand-warm-white border border-brand-border mb-8">
              <h4 className="text-xs uppercase tracking-widest text-brand-muted font-bold mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-brand-green" />
                <span>Education & Board Fellowships</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {doctor.degrees.map((deg, i) => (
                  <div key={i} className="p-2.5 bg-white rounded-lg border border-brand-border/60">
                    <span className="font-semibold text-brand-ink block">{deg.degree}</span>
                    <span className="text-brand-muted">{deg.institution} ({deg.year})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Signature & Consultation Action */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4 border-t border-brand-border">
              {/* Doctor Signature */}
              <div>
                <svg
                  className="w-44 h-12 text-brand-green opacity-90"
                  viewBox="0 0 240 70"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label={`Signature of ${doctor.name}`}
                >
                  <path
                    d="M15 50 C25 20, 35 15, 42 45 C45 55, 48 30, 52 35 C58 42, 65 40, 72 32 C78 26, 85 45, 92 38 C102 30, 110 35, 118 42 M75 35 L125 35 M135 48 C140 30, 148 20, 155 38 C160 50, 168 25, 175 32 C185 40, 195 35, 210 25 C218 20, 225 35, 230 40"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[11px] tracking-wider uppercase text-brand-muted font-medium mt-0.5 block">
                  {doctor.name} · Ahmedabad
                </span>
              </div>

              {/* Consultation CTA */}
              <a
                href="#book"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-green hover:bg-brand-green-hover text-white text-xs uppercase tracking-wider font-semibold rounded-md shadow-xs transition-colors"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
