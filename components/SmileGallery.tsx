"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { siteConfig } from "@/site.config";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { SlidersHorizontal, ArrowRight, Info } from "lucide-react";

export function SmileGallery() {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = siteConfig.smileCases[selectedCaseIndex];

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
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight") {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-brand-warm-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
              <span className="w-6 h-[1.5px] bg-brand-green" />
              <span>Treatment Showcase</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-3 font-normal">
              Thoughtful care. Natural-looking results.
            </h2>
            <p className="text-base text-brand-muted leading-relaxed font-normal">
              Explore how conservative, tooth-preserving treatments achieve natural harmony without unnatural over-bleaching or unnecessary crowns.
            </p>
          </div>

          {/* Treatment Category Tabs (Smile Design, Tooth Replacement, Dental Restorations) */}
          <div className="flex flex-wrap gap-2">
            {siteConfig.smileCases.map((c, idx) => (
              <button
                key={c.id}
                onClick={() => {
                  setSelectedCaseIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-all focus:outline-none cursor-pointer ${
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

        {/* Interactive Before / After Split Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Slider Container (7 cols) */}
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
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-brand-border select-none shadow-elevated cursor-ew-resize bg-brand-sage focus:outline-none focus:ring-2 focus:ring-brand-green/40"
            >
              {/* "After" Image (Full background) */}
              <div className="absolute inset-0">
                <ImageWithFallback
                  src={activeCase.afterImage}
                  alt={`After treatment simulation: ${activeCase.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 750px"
                  className="object-cover"
                  priority
                />
                <span className="absolute bottom-4 right-4 bg-brand-green/95 text-white text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-md backdrop-blur-sm pointer-events-none shadow-xs">
                  After
                </span>
              </div>

              {/* "Before" Image (Clipped overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <div
                  className="relative h-full"
                  style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100%" }}
                >
                  <ImageWithFallback
                    src={activeCase.beforeImage}
                    alt={`Before treatment baseline: ${activeCase.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 750px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-4 left-4 bg-brand-dark/85 text-white text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-md backdrop-blur-sm pointer-events-none shadow-xs">
                    Before
                  </span>
                </div>
              </div>

              {/* Draggable Divider Line & Knob */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none shadow-elevated"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-brand-green shadow-elevated flex items-center justify-center border border-brand-border/40 pointer-events-none">
                  <SlidersHorizontal className="w-4 h-4 text-brand-green" strokeWidth={1.75} />
                </div>
              </div>
            </div>

            {/* Slider Guidance & Honest Disclaimer */}
            <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-brand-muted mt-3 px-1 gap-1">
              <span>← Drag slider or tap to compare Before & After →</span>
              <span className="text-brand-muted/80 italic">
                * Illustrative demo case simulation for clinical demonstration.
              </span>
            </div>
          </div>

          {/* Case Clinical Notes & Specifics (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-brand-border shadow-xs">
              <span className="text-[11px] uppercase tracking-widest text-brand-clay font-bold block mb-2">
                {activeCase.tag}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-brand-green mb-3 font-normal">
                {activeCase.title}
              </h3>

              <p className="text-sm text-brand-ink/80 leading-relaxed font-normal mb-6">
                {activeCase.notes}
              </p>

              <div className="space-y-3 pt-4 border-t border-brand-border text-xs">
                <div className="flex items-center justify-between py-1.5 border-b border-brand-border/60">
                  <span className="text-brand-muted">Clinical Approach:</span>
                  <span className="font-medium text-brand-ink text-right max-w-[60%]">
                    {activeCase.treatment}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1.5 border-b border-brand-border/60">
                  <span className="text-brand-muted">Expected Duration:</span>
                  <span className="font-medium text-brand-ink">{activeCase.duration}</span>
                </div>

                <div className="flex items-center justify-between py-1.5">
                  <span className="text-brand-muted">Appointments:</span>
                  <span className="font-medium text-brand-ink">{activeCase.sittings}</span>
                </div>
              </div>

              <div className="mt-6 pt-4">
                <a
                  href="#book"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-brand-green hover:bg-brand-green-hover text-white text-xs tracking-wider uppercase font-semibold rounded-md transition-colors text-center shadow-xs"
                >
                  <span>Discuss Your Smile Goals</span>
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
