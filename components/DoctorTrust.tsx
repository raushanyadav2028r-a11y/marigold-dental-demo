"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { FadeIn } from "@/components/ui/motion";
import { CheckCircle2, GraduationCap, ShieldCheck, ArrowRight, Award } from "lucide-react";

export function DoctorTrust() {
  const { doctor } = siteConfig;

  return (
    <section id="doctor" className="py-14 sm:py-16 lg:py-32 bg-[#0E241F] text-brand-warm-white border-b border-brand-green-hover relative overflow-hidden">
      {/* Subtle architectural ambient emerald glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="max-w-2xl mb-8 sm:mb-10 lg:mb-16">
            <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-clay mb-3">
              <span className="w-6 h-[1.5px] bg-brand-clay" />
              <span>Doctor &amp; Studio Philosophy</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] tracking-tight text-white mb-4 font-normal leading-tight">
              Care guided by craft and empathy.
            </h2>
            <p className="text-base sm:text-lg text-brand-warm-white/75 leading-relaxed font-normal">
              Meet Dr. Ananya Mehta, bringing over 12 years of specialized clinical prosthodontics and implantology to Ahmedabad.
            </p>
          </div>
        </FadeIn>

        {/* Two-Column Asymmetrical Grid: Composed Imagery (Left) + Editorial Bio & Credentials (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Composed Clinical Imagery (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Main Doctor Portrait with Subtle Bronze Border */}
            <FadeIn direction="up">
              <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-[4/5] rounded-[2rem] overflow-hidden border border-brand-clay/30 shadow-elevated bg-brand-green/40">
                <ImageWithFallback
                  src={doctor.portraitImage}
                  alt={doctor.portraitAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E241F]/85 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-[#0E241F]/90 backdrop-blur-md border border-brand-warm-white/10 text-xs">
                  <p className="font-serif text-lg text-white font-normal">{doctor.name}</p>
                  <p className="text-brand-clay font-medium text-[11px] uppercase tracking-wider">{doctor.title}</p>
                  <p className="text-brand-warm-white/60 text-[10px] mt-0.5">{doctor.registration}</p>
                </div>
              </div>
            </FadeIn>

            {/* Secondary Image: Operatory & Accreditation */}
            <FadeIn delay={0.2} direction="up">
              <div className="grid grid-cols-1 min-[420px]:grid-cols-12 gap-3 lg:gap-4 items-center">
                <div className="min-[420px]:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden border border-brand-warm-white/15 shadow-xs bg-brand-green/30">
                  <ImageWithFallback
                    src={doctor.clinicInteriorImage}
                    alt={doctor.clinicInteriorAlt}
                    fill
                    sizes="(max-width: 768px) 60vw, 300px"
                    className="object-cover"
                  />
                </div>

                <div className="min-[420px]:col-span-5 p-4 rounded-2xl bg-white/5 border border-brand-warm-white/10 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-brand-clay font-semibold text-[11px] uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Protocol</span>
                  </div>
                  <p className="font-semibold text-white text-xs leading-snug">
                    Single Operatory Clean Room
                  </p>
                  <p className="text-brand-warm-white/60 text-[10px]">
                    Zero waiting queues
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Editorial Bio, Quotes, Credentials & Signature (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <FadeIn delay={0.15} direction="up">
              {/* Doctor Formal Intro */}
              <div className="pb-6 mb-6 border-b border-brand-warm-white/15">
                <span className="text-xs uppercase tracking-widest text-brand-clay font-bold block mb-2">
                  Clinical Background
                </span>
                <blockquote className="font-serif text-2xl sm:text-3xl text-white font-normal leading-snug italic mb-4">
                  &quot;{doctor.shortIntro}&quot;
                </blockquote>
              </div>

              {/* Three Core Practice Pillars */}
              <div className="space-y-4 mb-8">
                <h4 className="text-xs uppercase tracking-widest text-brand-clay font-bold">
                  Our Treatment Commitments
                </h4>
                <ul className="space-y-3.5 text-base lg:text-sm text-brand-warm-white/85">
                  {doctor.philosophyBullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="p-1 rounded-full bg-brand-clay/20 text-brand-clay shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} />
                      </div>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Qualifications Grid */}
              <div className="p-6 rounded-2xl bg-white/5 border border-brand-warm-white/10 mb-8">
                <h4 className="text-xs uppercase tracking-widest text-brand-warm-white/60 font-bold mb-4 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-brand-clay" />
                  <span>University Degrees &amp; Fellowships</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  {doctor.degrees.map((deg, i) => (
                    <div key={i} className="p-3 bg-white/5 rounded-xl border border-brand-warm-white/10">
                      <span className="font-semibold text-white block">{deg.degree}</span>
                      <span className="text-brand-warm-white/65 text-[11px]">
                        {deg.institution} ({deg.year})
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Signature & Consultation Action */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4 border-t border-brand-warm-white/15">
                <div>
                  <svg
                    className="w-44 h-12 text-brand-clay opacity-90"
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
                  <span className="text-[11px] tracking-wider uppercase text-brand-warm-white/50 font-medium mt-0.5 block">
                    {doctor.name} · Founder &amp; Specialist
                  </span>
                </div>

                <a
                  href="#book"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-clay hover:bg-brand-clay-hover text-white text-xs uppercase tracking-wider font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
