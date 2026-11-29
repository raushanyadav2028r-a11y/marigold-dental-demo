"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { WordReveal, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { MessageSquare, Phone, MapPin, CheckCircle2, Star, ArrowUpRight, Sparkles, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const whatsappUrl = `https://wa.me/${siteConfig.clinic.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Marigold Dental Studio, I would like to book an appointment with Dr. Ananya Mehta."
  )}`;

  return (
    <section id="hero" className="relative overflow-hidden pt-10 pb-16 lg:pt-20 lg:pb-28 bg-brand-warm-white border-b border-brand-border">
      {/* Subtle architectural ambient background glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-brand-sage/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-neutral/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-Column Art-Directed Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column: Expressive Typography, Hierarchy & Direct Actions (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Top Pill with subtle pulse indicator */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 self-start py-1.5 px-4 mb-8 rounded-full bg-brand-sage text-brand-green border border-brand-border text-xs tracking-wider uppercase font-semibold shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-brand-clay animate-pulse" />
              <span>MARIGOLD DENTAL STUDIO · BODAKDEV, AHMEDABAD</span>
            </motion.div>

            {/* Dribbble-level Expressive Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem] leading-[1.04] tracking-tight text-brand-green mb-8 font-normal">
              <WordReveal
                text="Your smile deserves thoughtful care."
                highlightWord="thoughtful"
                highlightClass="italic font-normal text-brand-green underline decoration-brand-clay/40 decoration-wavy decoration-1 underline-offset-8"
              />
            </h1>

            {/* Subheading with generous line-height */}
            <FadeIn delay={0.25} duration={0.5}>
              <p className="text-base sm:text-lg lg:text-[1.18rem] text-brand-ink/80 leading-relaxed max-w-2xl mb-10 font-normal">
                Modern dentistry, personalised guidance, and a more comfortable approach to your dental health led by Prosthodontist &amp; Implantologist Dr. Ananya Mehta.
              </p>
            </FadeIn>

            {/* Primary & Secondary CTAs with refined hover feedback */}
            <StaggerContainer staggerDelay={0.08} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <StaggerItem>
                <a
                  href="#book"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-brand-green hover:bg-brand-green-hover text-white text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-xl shadow-elevated transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-green/40 text-center cursor-pointer active:scale-98"
                >
                  <span>Book an Appointment</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </StaggerItem>

              <StaggerItem>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-brand-sage border border-brand-border text-brand-green text-xs sm:text-sm font-semibold tracking-wide rounded-xl transition-colors duration-200 text-center shadow-xs cursor-pointer active:scale-98"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <MessageSquare className="w-4 h-4 text-brand-green" strokeWidth={2} />
                  <span>WhatsApp Us</span>
                </a>
              </StaggerItem>
            </StaggerContainer>

            {/* Social Trust & Location Metadata Strip */}
            <FadeIn delay={0.4} duration={0.5}>
              <div className="flex flex-wrap items-center gap-5 max-sm:gap-x-4 max-sm:gap-y-1 pt-6 border-t border-brand-border text-xs text-brand-muted">
                <div className="flex items-center gap-1.5 text-brand-ink font-medium">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-brand-green">4.9</span>
                  <span className="text-brand-muted">(348 Ahmedabad patients)</span>
                </div>
                <span className="hidden lg:inline opacity-30">|</span>
                <a
                  href={`tel:${siteConfig.clinic.contact.phoneRaw}`}
                  className="flex items-center gap-1.5 max-lg:min-h-11 font-medium text-brand-ink hover:text-brand-green transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-green" strokeWidth={1.75} />
                  <span>+91 98250 44120</span>
                </a>
                <span className="hidden lg:inline opacity-30">|</span>
                <span className="flex items-center gap-1 text-brand-muted">
                  <MapPin className="w-3.5 h-3.5 text-brand-green" strokeWidth={1.75} />
                  <span>Near Rajpath Club, Bodakdev</span>
                </span>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Architectural Image Composition (5 cols) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Main Photo Frame with Sculptural Rounded Geometry */}
              <div className="relative aspect-[4/3] lg:aspect-[4/5] rounded-[2.25rem] overflow-hidden border border-brand-border/80 shadow-elevated bg-brand-sage">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80"
                  alt="Dr. Ananya Mehta consulting attentively with patient at Marigold Dental Studio"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 550px"
                  className="object-cover object-center scale-[1.02] hover:scale-100 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green/30 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Top Accent Floating Tag */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-brand-border px-4 py-1.5 rounded-full shadow-subtle text-xs font-medium text-brand-green flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-clay" />
                <span>Private Single-Operatory</span>
              </div>

              {/* Bottom Floating Trust Card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="relative -mt-5 mx-3 lg:mx-0 lg:absolute lg:-bottom-6 lg:-left-8 bg-white/95 backdrop-blur-md border border-brand-border p-4 sm:p-5 rounded-2xl shadow-elevated max-w-[290px]"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-brand-sage text-brand-green shrink-0 mt-0.5">
                    <Sparkles className="w-5 h-5 text-brand-clay" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-green uppercase tracking-wider">
                      Dr. Ananya Mehta
                    </p>
                    <p className="text-[11px] text-brand-muted mt-0.5 leading-snug">
                      BDS, MDS · Prosthodontist &amp; Implantologist with 12+ years clinical experience.
                    </p>
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded w-fit">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Class-B Hospital Sterilization</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Clean Architectural Trust Strip Below Hero */}
        <FadeIn delay={0.45} duration={0.6}>
          <div className="mt-9 lg:mt-20 pt-8 border-t border-brand-border grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {siteConfig.trustRow.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col max-lg:justify-start justify-center ${
                  index !== 0 ? "lg:border-l lg:border-brand-border lg:pl-8" : ""
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" strokeWidth={1.75} />
                  <span className="font-semibold text-sm sm:text-base text-brand-ink">
                    {item.label}
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-brand-muted font-normal pl-6">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
