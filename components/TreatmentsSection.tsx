"use client";

import React, { useState, useEffect } from "react";
import { siteConfig, ServiceItem } from "@/site.config";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { motionEase, useReducedMotion, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { ArrowUpRight, Clock, ShieldCheck, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function TreatmentsSection() {
  const reducedMotion = useReducedMotion();
  const [activeHoverId, setActiveHoverId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(siteConfig.services[0].id);

  useEffect(() => {
    const handleExpandEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ id: string }>;
      if (customEvent.detail && customEvent.detail.id) {
        setExpandedId(customEvent.detail.id);
      }
    };
    window.addEventListener("expand-treatment", handleExpandEvent);
    return () => window.removeEventListener("expand-treatment", handleExpandEvent);
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleSelectService = (serviceTitle: string) => {
    const bookSection = document.getElementById("book");
    if (bookSection) {
      bookSection.scrollIntoView();
      const selectElement = document.getElementById("service") as HTMLSelectElement | null;
      if (selectElement) {
        for (let i = 0; i < selectElement.options.length; i++) {
          if (
            selectElement.options[i].text.includes(serviceTitle) ||
            selectElement.options[i].value.includes(serviceTitle)
          ) {
            selectElement.selectedIndex = i;
            selectElement.dispatchEvent(new Event("change", { bubbles: true }));
            break;
          }
        }
      }
    }
  };

  return (
    <section id="treatments" className="py-14 sm:py-16 lg:py-32 bg-brand-sage border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 lg:mb-16">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
                <span className="w-6 h-[1.5px] bg-brand-green" />
                <span>Signature Dental Treatments</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
                Care for every kind of smile.
              </h2>
              <p className="text-base text-brand-ink/80 leading-relaxed font-normal">
                From single-tooth restorations to full-mouth digital rehabilitation, all treatments are delivered with high-precision optics, gentle anesthesia, and transparent fee schedules.
              </p>
            </div>

            <div className="text-xs text-brand-muted shrink-0 self-start md:self-auto bg-white/80 px-4 py-2.5 rounded-xl border border-brand-border flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-clay" />
              <span>All treatments led personally by Dr. Ananya Mehta</span>
            </div>
          </div>
        </FadeIn>

        {/* Structured Editorial Service List (High-Craftsmanship Master Index) */}
        <div className="border border-brand-border/80 bg-white/80 backdrop-blur-xs rounded-2xl overflow-hidden shadow-subtle divide-y divide-brand-border/80">
          <StaggerContainer staggerDelay={0.06}>
            {siteConfig.services.map((service: ServiceItem) => {
              const isHovered = activeHoverId === service.id;
              const isExpanded = expandedId === service.id;

              return (
                <StaggerItem key={service.id}>
                  <div
                    id={`treatment-${service.id}`}
                    onMouseEnter={() => setActiveHoverId(service.id)}
                    onMouseLeave={() => setActiveHoverId(null)}
                    className={`transition-colors duration-200 ${
                      isExpanded
                        ? "bg-white"
                        : isHovered
                        ? "bg-brand-sage/40"
                        : "bg-transparent"
                    }`}
                  >
                    {/* Clickable Header Row */}
                    <div
                      role="button"
                      tabIndex={0}
                      aria-expanded={isExpanded}
                      aria-label={service.title}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          toggleExpand(service.id);
                        }
                      }}
                      onClick={() => toggleExpand(service.id)}
                      className="lift-card py-5 max-sm:py-4 lg:py-8 px-4 sm:px-6 lg:px-10 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 max-sm:gap-3 select-none group"
                    >
                      {/* Left: Number + Title + Category + Tagline */}
                      <div className="flex items-start gap-3 lg:gap-8 flex-1">
                        <span className="font-serif text-2xl sm:text-3xl lg:text-4xl text-brand-green/30 group-hover:text-brand-clay transition-colors font-light shrink-0 w-7 lg:w-10">
                          {service.number}
                        </span>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 max-sm:gap-y-1.5 mb-1.5">
                            <h3 className="font-serif text-xl sm:text-2xl lg:text-[1.65rem] text-brand-green group-hover:text-brand-green-hover transition-colors font-normal">
                              {service.title}
                            </h3>
                            <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-sage text-brand-green font-semibold border border-brand-border/60">
                              {service.category}
                            </span>
                          </div>
                          <p className="text-sm text-brand-muted leading-relaxed max-w-2xl font-normal">
                            {service.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Right: Price & Thumbnail & Expand Arrow */}
                      <div className="flex items-center justify-between md:justify-end gap-6 sm:gap-10 mt-3 max-sm:mt-0 md:mt-0 pl-10 md:pl-0">
                        <div className="text-left md:text-right">
                          <span className="text-[10px] uppercase tracking-wider text-brand-muted block font-medium">
                            Baseline Guideline
                          </span>
                          <span className="font-serif text-base sm:text-lg font-semibold text-brand-ink">
                            {service.startingPrice}
                          </span>
                        </div>

                        {/* Small Photographic Preview Thumbnail */}
                        <div className="hidden lg:block w-20 h-14 rounded-lg overflow-hidden border border-brand-border relative shrink-0 opacity-80 group-hover:opacity-100 transition-opacity bg-brand-sage">
                          <ImageWithFallback
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>

                        {/* Expand Trigger Button */}
                        <div
                          className={`w-9 h-9 rounded-full border border-brand-border bg-white flex items-center justify-center text-brand-green transition-all duration-300 ${
                            isExpanded ? "bg-brand-green max-sm:!bg-brand-green text-white rotate-90" : "group-hover:border-brand-green/40"
                          }`}
                        >
                          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                        </div>
                      </div>
                    </div>

                    {/* Expanded Detailed Panel */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.26, ease: motionEase }}
                          className="overflow-hidden"
                        >
                          <div className="px-2 sm:px-4 lg:px-12 pb-5 lg:pb-10 pt-2">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-4 lg:gap-8 lg:p-8 rounded-2xl bg-brand-warm-white border border-brand-border shadow-xs items-center">
                              {/* Left Specs */}
                              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                                <div>
                                  <h4 className="text-xs uppercase tracking-widest text-brand-green font-bold mb-3 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-brand-clay" />
                                    <span>Clinical Approach &amp; Materials</span>
                                  </h4>
                                  <p className="text-base text-brand-ink/90 leading-relaxed font-normal">
                                    {service.description}
                                  </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-brand-border text-xs text-brand-ink">
                                  <div className="space-y-1">
                                    <span className="text-brand-muted block">Duration:</span>
                                    <span className="font-semibold flex items-center gap-1.5">
                                      <Clock className="w-3.5 h-3.5 text-brand-green" />
                                      {service.duration}
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    <span className="text-brand-muted block">Sterilization:</span>
                                    <span className="font-semibold flex items-center gap-1.5">
                                      <ShieldCheck className="w-3.5 h-3.5 text-brand-green" />
                                      Class-B Autoclave
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    <span className="text-brand-muted block">Fee Breakdown:</span>
                                    <span className="font-semibold text-brand-green">
                                      Itemized written quote
                                    </span>
                                  </div>
                                </div>

                                <div className="pt-2">
                                  <button
                                    type="button"
                                    onClick={() => handleSelectService(service.title)}
                                    className="inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-brand-green hover:bg-brand-green-hover text-white text-xs uppercase tracking-wider font-semibold rounded-xl transition-colors cursor-pointer shadow-xs"
                                  >
                                    <span>Enquire About {service.title}</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              {/* Right Image with High Polish */}
                              <div className="lg:col-span-5">
                                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-brand-border bg-brand-sage shadow-subtle">
                                  <ImageWithFallback
                                    src={service.image}
                                    alt={service.imageAlt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 450px"
                                    className="object-cover"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Footnote */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-brand-muted gap-2 px-2">
          <p>
            * Displayed prices represent conservative baseline estimates. Exact treatment quotes are provided in writing following your 3D digital scan.
          </p>
          <a
            href="#book"
            className="text-brand-green hover:underline font-semibold inline-flex items-center gap-1 shrink-0 max-sm:min-h-11"
          >
            <span>Book a diagnostic consultation →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
