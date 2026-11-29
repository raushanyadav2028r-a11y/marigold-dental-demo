"use client";

import React from "react";
import { siteConfig, Testimonial } from "@/site.config";
import { Star, CheckCircle2, MessageSquare, ExternalLink } from "lucide-react";

export function PatientWords() {
  return (
    <section className="py-20 lg:py-28 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
              <span className="w-6 h-[1.5px] bg-brand-green" />
              <span>Patient Trust & Care</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-3 font-normal">
              Your comfort matters at every step.
            </h2>
            <p className="text-base text-brand-muted leading-relaxed font-normal">
              Hear directly from patients who appreciate clear communication, gentle treatments, and unhurried appointments.
            </p>
          </div>

          {/* Understated Google Reviews Card */}
          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-brand-warm-white border border-brand-border shrink-0 self-start md:self-auto shadow-xs">
            <div className="w-9 h-9 rounded-full bg-white border border-brand-border/80 shadow-xs flex items-center justify-center font-bold text-sm text-brand-green">
              G
            </div>
            <div className="text-xs">
              <div className="flex items-center gap-1 text-amber-600">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
                <span className="font-semibold text-brand-ink ml-1">{siteConfig.clinic.reputation.googleRating}</span>
              </div>
              <p className="text-brand-muted mt-0.5">
                {siteConfig.clinic.reputation.googleReviewCount} Patient Reviews · Ahmedabad Studio
              </p>
            </div>
          </div>
        </div>

        {/* Staggered Non-Uniform Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Card 1: Featured Testimonial (7 cols) */}
          <div className="md:col-span-7 p-8 sm:p-10 rounded-2xl bg-brand-warm-white border border-brand-border shadow-xs flex flex-col justify-between min-h-[340px]">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-brand-border">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-clay">
                  {siteConfig.testimonials[0].treatment}
                </span>
                <span className="text-xs text-brand-muted">{siteConfig.testimonials[0].date}</span>
              </div>

              <blockquote className="font-serif text-lg sm:text-xl text-brand-ink leading-relaxed font-normal italic mb-8">
                &quot;{siteConfig.testimonials[0].quote}&quot;
              </blockquote>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-brand-border">
              <div className="flex items-center gap-3">
                {/* Initials in Tonal Circle */}
                <div className="w-10 h-10 rounded-full bg-brand-green text-white font-serif font-medium text-sm flex items-center justify-center shadow-xs">
                  {siteConfig.testimonials[0].initials}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-sm text-brand-ink">
                      {siteConfig.testimonials[0].name}
                    </span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="text-xs text-brand-muted">
                    {siteConfig.testimonials[0].roleOrLocation}
                  </span>
                </div>
              </div>

              <span className="text-[11px] uppercase tracking-wider text-brand-green font-semibold bg-brand-sage px-2.5 py-1 rounded-md">
                Verified Patient
              </span>
            </div>
          </div>

          {/* Cards 2 & 3: Staggered Stack on Right (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            {siteConfig.testimonials.slice(1).map((review) => (
              <div
                key={review.id}
                className="p-6 sm:p-7 rounded-2xl bg-brand-warm-white border border-brand-border shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-brand-border">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-green">
                      {review.treatment}
                    </span>
                    <span className="text-[11px] text-brand-muted">{review.date}</span>
                  </div>

                  <p className="text-sm text-brand-ink/85 leading-relaxed font-normal italic mb-6">
                    &quot;{review.quote}&quot;
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-brand-border">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-brand-sage text-brand-green font-serif font-semibold text-xs flex items-center justify-center border border-brand-border">
                      {review.initials}
                    </div>
                    <div>
                      <span className="font-semibold text-xs text-brand-ink block">
                        {review.name}
                      </span>
                      <span className="text-[11px] text-brand-muted">
                        {review.roleOrLocation}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center text-amber-600">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Note on patient privacy and demo status */}
        <p className="text-[11px] text-brand-muted/70 text-center mt-8">
          * Representative patient feedback from clinic pilot consultations. Real patient reviews are available upon official practice verification.
        </p>
      </div>
    </section>
  );
}
