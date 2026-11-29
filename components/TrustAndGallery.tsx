"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { siteConfig } from "@/site.config";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { Star, CheckCircle2, ArrowRight, Sparkles, Quote } from "lucide-react";

export function TrustAndGallery() {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = siteConfig.smileCases[selectedCaseIndex];
  const primaryReview = siteConfig.testimonials[0];
  const secondaryReviews = siteConfig.testimonials.slice(1);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    return () => window.removeEventListener("mouseup", handleMouseUp);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <section className="py-14 sm:py-16 lg:py-36 bg-brand-warm-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-32">
        {/* ============================================================== */}
        {/* PART 1: SOPHISTICATED EDITORIAL TESTIMONIALS SPREAD            */}
        {/* ============================================================== */}
        <div>
          <FadeIn direction="up">
            {/* Demo Disclaimer Notice */}
            <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>Demonstration content — illustrative sample testimonials for sales preview</span>
            </div>
          </FadeIn>
          <FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 lg:mb-16">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
                  <span className="w-6 h-[1.5px] bg-brand-green" />
                  <span>Patient Trust &amp; Testimonials</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-3 font-normal">
                  Words from those we treat.
                </h2>
                <p className="text-base text-brand-muted leading-relaxed font-normal">
                  Honest experiences from patients who entrusted Dr. Ananya Mehta with their oral health, comfort, and smile aesthetics.
                </p>
              </div>

              {/* Google Verified Review Badge */}
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-brand-border shrink-0 self-start md:self-auto shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-brand-sage text-brand-green flex items-center justify-center font-bold text-base">
                  G
                </div>
                <div className="text-xs">
                  <div className="flex items-center gap-1.5 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                    <span className="font-bold text-brand-green text-sm ml-0.5">{siteConfig.clinic.reputation.googleRating}</span>
                  </div>
                  <p className="text-brand-muted mt-0.5">
                    {siteConfig.clinic.reputation.googleReviewCount} Verified Google Reviews · Ahmedabad
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Asymmetrical Editorial Review Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Featured Primary Editorial Review (7 cols) */}
            <div className="lg:col-span-7 p-5 sm:p-7 lg:p-12 rounded-3xl bg-white border border-brand-border shadow-xs flex flex-col justify-between relative overflow-hidden">
              <Quote className="w-16 h-16 text-brand-green/10 absolute -top-2 right-6 pointer-events-none" />

              <div className="space-y-6">
                <div className="flex items-center gap-2 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-xs font-semibold text-brand-green uppercase tracking-wider ml-2 px-2.5 py-0.5 rounded-full bg-brand-sage">
                    {primaryReview.treatment}
                  </span>
                </div>

                <blockquote className="font-serif text-xl sm:text-2xl text-brand-ink leading-relaxed font-normal">
                  &quot;{primaryReview.quote}&quot;
                </blockquote>
              </div>

              <div className="pt-8 border-t border-brand-border flex items-center justify-between flex-wrap gap-3 mt-5 lg:mt-8">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-brand-sage border border-brand-green/30 flex items-center justify-center font-serif text-sm font-semibold text-brand-green">
                    {primaryReview.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-brand-ink">{primaryReview.name}</p>
                    <p className="text-xs text-brand-muted">{primaryReview.roleOrLocation}</p>
                  </div>
                </div>

                <span className="text-[11px] text-brand-muted/70">{primaryReview.date}</span>
              </div>
            </div>

            {/* Two Secondary Verified Reviews (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
              {secondaryReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 lg:p-7 rounded-3xl bg-white border border-brand-border shadow-xs flex flex-col justify-between flex-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-green px-2 py-0.5 rounded bg-brand-sage">
                        {rev.treatment}
                      </span>
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>

                    <p className="text-base lg:text-sm text-brand-ink/85 leading-relaxed font-normal italic mb-4">
                      &quot;{rev.quote}&quot;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs">
                    <span className="font-semibold text-brand-ink">{rev.name} · {rev.roleOrLocation}</span>
                    <span className="text-brand-muted">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* PART 2: DISTINCTIVE CLINICAL OUTCOMES & BEFORE/AFTER GALLERY  */}
        {/* ============================================================== */}
        <div className="p-4 sm:p-6 lg:p-14 rounded-3xl bg-brand-sage/60 border border-brand-border shadow-subtle">
          <FadeIn direction="up">
            {/* Gallery Header with Case Selector */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 mb-10 border-b border-brand-border">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-brand-clay font-bold mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Illustrative Clinical Outcomes</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-brand-green font-normal">
                  Natural-looking treatment results.
                </h3>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {siteConfig.smileCases.map((c, idx) => (
                  <button
                    key={c.id}
                    aria-pressed={selectedCaseIndex === idx}
                    onClick={() => {
                      setSelectedCaseIndex(idx);
                      setSliderPosition(50);
                    }}
                    className={`max-lg:min-h-11 px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                      selectedCaseIndex === idx
                        ? "bg-brand-green text-white shadow-xs"
                        : "bg-white text-brand-ink hover:bg-brand-sage border border-brand-border"
                    }`}
                  >
                    {c.tag}
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Slider & Case Specifications */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Interactive Before/After Comparison Slider (7 cols) */}
            <div className="lg:col-span-7">
              <div
                ref={containerRef}
                role="slider"
                aria-label="Before and after clinical comparison slider"
                aria-valuenow={Math.round(sliderPosition)}
                aria-valuemin={0}
                aria-valuemax={100}
                tabIndex={0}
                onKeyDown={handleKeyDown}
                onMouseDown={(e) => {
                  setIsDragging(true);
                  handleMove(e.clientX);
                }}
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
                onTouchStart={(e) => handleMove(e.touches[0].clientX)}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-brand-border select-none touch-pan-y shadow-elevated cursor-ew-resize bg-brand-sage focus:outline-none focus:ring-2 focus:ring-brand-green/40"
              >
                {/* After Image */}
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={activeCase.afterImage}
                    alt={`After treatment simulation: ${activeCase.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 750px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-4 right-4 bg-brand-green/95 text-white text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-md backdrop-blur-sm pointer-events-none shadow-xs">
                    After
                  </span>
                </div>

                {/* Before Image with Clip */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: "inset(0 " + (100 - sliderPosition) + "% 0 0)" }}
                >
                  <div className="relative h-full">
                    <ImageWithFallback
                      src={activeCase.beforeImage}
                      alt={`Before treatment baseline: ${activeCase.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 750px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-4 left-4 bg-black/75 text-white text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-md backdrop-blur-sm pointer-events-none shadow-xs">
                      Before
                    </span>
                  </div>
                </div>

                {/* Draggable Divider Line & Central Handle */}
                <div
                  className="absolute top-0 bottom-0 w-[2px] bg-white cursor-ew-resize pointer-events-none shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-brand-green shadow-elevated flex items-center justify-center font-bold text-xs border border-brand-border">
                    ⟷
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-brand-muted mt-3 text-center">
                Drag slider or use arrow keys to inspect tooth proportions &amp; shade calibration
              </p>
            </div>

            {/* Case Documentation & Technical Specifications (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs uppercase tracking-widest text-brand-clay font-bold block mb-1">
                  {activeCase.tag} Case Study
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl text-brand-green font-normal">
                  {activeCase.title}
                </h4>
              </div>

              <p className="text-base lg:text-sm text-brand-ink/85 leading-relaxed font-normal">
                {activeCase.notes}
              </p>

              <div className="space-y-2.5 p-5 rounded-2xl bg-white border border-brand-border text-xs">
                <div className="flex items-center justify-between gap-3 py-1 border-b border-brand-border/60">
                  <span className="text-brand-muted font-medium">Procedure:</span>
                  <span className="font-semibold text-brand-ink text-right max-w-[65%]">
                    {activeCase.treatment}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 py-1 border-b border-brand-border/60">
                  <span className="text-brand-muted font-medium">Turnaround:</span>
                  <span className="font-semibold text-brand-ink">{activeCase.duration}</span>
                </div>
                <div className="flex items-center justify-between gap-3 py-1">
                  <span className="text-brand-muted font-medium">Clinical Visits:</span>
                  <span className="font-semibold text-brand-ink">{activeCase.sittings}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-green hover:bg-brand-green-hover text-white text-xs uppercase tracking-wider font-semibold rounded-xl shadow-xs transition-colors"
                >
                  <span>Discuss a Similar Treatment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
