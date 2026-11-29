"use client";

import React, { useState } from "react";
import { siteConfig, ServiceItem } from "@/site.config";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { ArrowUpRight, Clock, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";

export function ServicesList() {
  const [activeHoverId, setActiveHoverId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleSelectService = (serviceTitle: string) => {
    const bookSection = document.getElementById("book");
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: "smooth" });
      const selectElement = document.getElementById("service") as HTMLSelectElement | null;
      if (selectElement) {
        for (let i = 0; i < selectElement.options.length; i++) {
          if (selectElement.options[i].text.includes(serviceTitle) || selectElement.options[i].value.includes(serviceTitle)) {
            selectElement.selectedIndex = i;
            selectElement.dispatchEvent(new Event("change", { bubbles: true }));
            break;
          }
        }
      }
    }
  };

  return (
    <section id="treatments" className="py-20 lg:py-28 bg-brand-sage border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
            <span className="w-6 h-[1.5px] bg-brand-green" />
            <span>Dental Treatments</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
            Care for every kind of smile.
          </h2>
          <p className="text-base text-brand-ink/80 leading-relaxed font-normal">
            Explore our dental services and find the right care for your needs. We practice minimally invasive dentistry, explaining every step before treatment begins.
          </p>
        </div>

        {/* Structured Editorial Service List (NOT 6 identical cards) */}
        <div className="border-t border-brand-border/80 divide-y divide-brand-border/80 bg-white/70 backdrop-blur-xs rounded-xl overflow-hidden shadow-subtle border">
          {siteConfig.services.map((service: ServiceItem) => {
            const isHovered = activeHoverId === service.id;
            const isExpanded = expandedId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveHoverId(service.id)}
                onMouseLeave={() => setActiveHoverId(null)}
                className={`transition-colors duration-200 ${
                  isHovered ? "bg-brand-sage/40" : "bg-transparent"
                }`}
              >
                {/* Clickable Header Row */}
                <div
                  onClick={() => toggleExpand(service.id)}
                  className="py-6 sm:py-7 px-5 sm:px-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                >
                  {/* Left: Number + Title + Category + Tagline */}
                  <div className="flex items-start gap-4 sm:gap-6 flex-1">
                    <span className="font-serif text-2xl sm:text-3xl text-brand-green/40 group-hover:text-brand-clay transition-colors font-light shrink-0 w-8">
                      {service.number}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <h3 className="font-serif text-xl sm:text-2xl text-brand-green transition-colors font-normal">
                          {service.title}
                        </h3>
                        <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-brand-sage text-brand-green font-semibold">
                          {service.category}
                        </span>
                      </div>
                      <p className="text-sm text-brand-muted leading-relaxed max-w-xl font-normal">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Right: Price & Thumbnail & Expand Arrow */}
                  <div className="flex items-center justify-between md:justify-end gap-5 sm:gap-8 mt-2 md:mt-0 pl-12 sm:pl-0">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] uppercase tracking-wider text-brand-muted block font-medium">
                        Baseline Estimate
                      </span>
                      <span className="font-medium text-sm sm:text-base text-brand-ink font-serif">
                        {service.startingPrice}
                      </span>
                    </div>

                    {/* Small Photographic Preview Thumbnail */}
                    <div className="hidden lg:block w-20 h-14 rounded-md overflow-hidden border border-brand-border relative shrink-0 opacity-85 group-hover:opacity-100 transition-opacity bg-brand-sage">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    {/* Arrow Button */}
                    <div className="w-8 h-8 rounded-full border border-brand-border bg-white flex items-center justify-center text-brand-green transition-transform">
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? "rotate-90 text-brand-clay" : ""
                        }`}
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>
                </div>

                {/* Expanded Detailed Panel */}
                {isExpanded && (
                  <div className="px-5 sm:px-14 pb-8 pt-2 animate-in fade-in duration-200">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 rounded-xl bg-brand-warm-white border border-brand-border shadow-xs">
                      <div className="lg:col-span-8 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs uppercase tracking-widest text-brand-green font-semibold mb-2">
                            Treatment Details & Clinical Approach
                          </h4>
                          <p className="text-sm sm:text-base text-brand-ink/90 leading-relaxed font-normal mb-4">
                            {service.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-brand-muted pt-3 border-t border-brand-border">
                          <span className="flex items-center gap-1.5 font-medium text-brand-ink">
                            <Clock className="w-3.5 h-3.5 text-brand-green" strokeWidth={1.5} />
                            {service.duration}
                          </span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-brand-green" />
                            Class-B Hospital Sterilization
                          </span>
                          <span>·</span>
                          <span>Clear Written Estimates</span>
                        </div>
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                        <div className="relative aspect-[16/9] lg:aspect-[4/3] rounded-lg overflow-hidden border border-brand-border bg-brand-sage">
                          <ImageWithFallback
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 350px"
                            className="object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSelectService(service.title)}
                          className="w-full inline-flex items-center justify-center py-2.5 px-4 bg-brand-green hover:bg-brand-green-hover text-white text-xs tracking-wider uppercase font-semibold rounded-md transition-colors text-center cursor-pointer shadow-xs"
                        >
                          Enquire about {service.title} →
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-brand-muted gap-2 px-2">
          <p>
            * Prices represent baseline estimates. Final fees depend on individual diagnostic examination and material choice.
          </p>
          <a href="#pricing" className="text-brand-green hover:underline font-semibold inline-flex items-center gap-1">
            <span>View treatment fee schedule</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
