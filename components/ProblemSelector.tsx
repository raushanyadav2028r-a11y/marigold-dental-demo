"use client";

import React, { useState } from "react";
import { siteConfig } from "@/site.config";
import { FadeIn } from "@/components/ui/motion";
import {
  AlertCircle,
  Stethoscope,
  Smile,
  Sparkles,
  ShieldCheck,
  Calendar,
  ArrowRight,
  Clock,
  FileText,
  ChevronRight,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ProblemSelector() {
  const [activeConcernIndex, setActiveConcernIndex] = useState(0);

  const activeProblem = siteConfig.patientProblems[activeConcernIndex];

  // Refined, concise clinical diagnostic details
  const problemDetailsMap: Record<
    string,
    {
      category: string;
      clinicalApproach: string;
      diagnosticScope: string;
      typicalDuration: string;
      baselineFee: string;
    }
  > = {
    "tooth-pain": {
      category: "Restorative Endodontics",
      clinicalApproach:
        "Microscope-guided assessment to relieve throbbing pain while preserving virgin tooth structure. Computer-regulated local anesthesia eliminates the sting of traditional injections.",
      diagnosticScope: "Digital 3D Intraoral Scan & Apex Localization",
      typicalDuration: "50–60 min single sitting",
      baselineFee: "From ₹6,500",
    },
    "missing-teeth": {
      category: "Implantology & Prosthetics",
      clinicalApproach:
        "Computer-guided Swiss titanium root replacements planned with 3D CBCT scans. Restores complete chewing strength and natural contours without affecting adjacent teeth.",
      diagnosticScope: "3D Bone Density Analysis & Digital Guide",
      typicalDuration: "45–60 min surgical placement",
      baselineFee: "From ₹32,000",
    },
    "crooked-teeth": {
      category: "Digital Orthodontics",
      clinicalApproach:
        "Discreet, custom clear aligners mapped through optical intraoral scans. We generate a full 3D simulation of your smile progression before your aligners are fabricated.",
      diagnosticScope: "Full-Arch 3D Optical Scan & Movement Simulation",
      typicalDuration: "6–12 months treatment journey",
      baselineFee: "From ₹65,000",
    },
    "smile-concerns": {
      category: "Aesthetic Smile Design",
      clinicalApproach:
        "Contact-lens-thin porcelain veneers calibrated to your facial symmetry and skin tone. We preserve over 95% of healthy virgin enamel, avoiding aggressive tooth grinding.",
      diagnosticScope: "Digital Smile Design (DSD) Facial Analysis",
      typicalDuration: "2 visits over 8–10 days",
      baselineFee: "From ₹14,000 / tooth",
    },
    "teeth-cleaning": {
      category: "Preventative Hygiene",
      clinicalApproach:
        "Ultrasonic scaling followed by pH-neutral stain lifting. Safely brightens enamel by 4 to 7 shades lifting coffee, tea, and tobacco pigments without causing tooth sensitivity.",
      diagnosticScope: "Periodontal Gum Pocket Screening & Plaque Chart",
      typicalDuration: "45 min in-clinic treatment",
      baselineFee: "From ₹9,000",
    },
    "routine-checkup": {
      category: "Comprehensive Care",
      clinicalApproach:
        "An unhurried 45-minute dental wellness assessment. We project your teeth in 4K high-definition so you see exactly what we see, followed by an honest written oral health plan.",
      diagnosticScope: "Low-Radiation 3D Scan & Oral Tissue Screening",
      typicalDuration: "45 min comprehensive consult",
      baselineFee: "₹1,000 (Credited against treatment)",
    },
  };

  const currentDetails = problemDetailsMap[activeProblem.id] || problemDetailsMap["tooth-pain"];

  const getIcon = (id: string) => {
    switch (id) {
      case "tooth-pain":
        return <AlertCircle className="w-4 h-4 text-brand-clay" strokeWidth={1.75} />;
      case "missing-teeth":
        return <Stethoscope className="w-4 h-4 text-brand-green" strokeWidth={1.75} />;
      case "crooked-teeth":
        return <Smile className="w-4 h-4 text-brand-green" strokeWidth={1.75} />;
      case "smile-concerns":
        return <Sparkles className="w-4 h-4 text-brand-clay" strokeWidth={1.75} />;
      case "teeth-cleaning":
        return <ShieldCheck className="w-4 h-4 text-brand-green" strokeWidth={1.75} />;
      case "routine-checkup":
        return <Calendar className="w-4 h-4 text-brand-green" strokeWidth={1.75} />;
      default:
        return <Stethoscope className="w-4 h-4 text-brand-green" strokeWidth={1.75} />;
    }
  };

  const handleBookForConcern = (targetService: string) => {
    const bookSection = document.getElementById("book");
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: "smooth" });
      const selectElement = document.getElementById("service") as HTMLSelectElement | null;
      if (selectElement) {
        for (let i = 0; i < selectElement.options.length; i++) {
          if (
            selectElement.options[i].text.includes(targetService) ||
            selectElement.options[i].value.includes(targetService)
          ) {
            selectElement.selectedIndex = i;
            selectElement.dispatchEvent(new Event("change", { bubbles: true }));
            break;
          }
        }
      }
    }
  };

  const handleViewTreatmentSpecs = (targetService: string) => {
    const service = siteConfig.services.find(
      (s) =>
        s.title.toLowerCase().includes(targetService.toLowerCase()) ||
        targetService.toLowerCase().includes(s.title.toLowerCase())
    );
    if (service) {
      const el = document.getElementById(`treatment-${service.id}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        window.dispatchEvent(new CustomEvent("expand-treatment", { detail: { id: service.id } }));
      } else {
        const section = document.getElementById("treatments");
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section className="py-14 sm:py-16 lg:py-28 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="max-w-2xl mb-8 sm:mb-10 lg:mb-16">
            <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
              <span className="w-6 h-[1.5px] bg-brand-green" />
              <span>Interactive Patient Concern Guide</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
              What brings you in today?
            </h2>
            <p className="text-base text-brand-muted leading-relaxed font-normal">
              Select your primary dental concern to explore our conservative clinical approach and prefill your appointment request with Dr. Ananya Mehta.
            </p>
          </div>
        </FadeIn>

        {/* Editorial Asymmetrical Split: Vertical Concern Selector (5 cols) + Dynamic Focus Board (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Interactive Concern Selector Stack (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted block mb-3 px-1">
              Select your dental concern:
            </span>

            {siteConfig.patientProblems.map((problem, idx) => {
              const isSelected = activeConcernIndex === idx;

              return (
                <button
                  key={problem.id}
                  type="button"
                  aria-pressed={activeConcernIndex === idx}
                  onClick={() => setActiveConcernIndex(idx)}
                  className={`w-full group p-4 sm:p-5 rounded-xl border text-left transition-all duration-200 flex items-center justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-green/30 relative overflow-hidden ${
                    isSelected
                      ? "bg-brand-sage border-brand-green shadow-xs"
                      : "bg-brand-warm-white hover:bg-brand-sage/40 border-brand-border hover:border-brand-green/30"
                  }`}
                >
                  {/* Selected Indicator Strip on Left */}
                  {isSelected && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-green" />
                  )}

                  <div className="flex items-center gap-3.5 min-w-0 pl-1">
                    <div
                      className={`p-2 rounded-lg border shrink-0 transition-colors ${
                        isSelected
                          ? "bg-white border-brand-green/40"
                          : "bg-white border-brand-border group-hover:border-brand-green/30"
                      }`}
                    >
                      {getIcon(problem.id)}
                    </div>
                    <div className="min-w-0 lg:truncate">
                      <h3
                        className={`text-sm sm:text-base font-semibold lg:truncate transition-colors ${
                          isSelected ? "text-brand-green" : "text-brand-ink group-hover:text-brand-green"
                        }`}
                      >
                        {problem.label}
                      </h3>
                      <p className="text-sm lg:text-xs text-brand-muted lg:truncate font-normal">
                        {problem.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {isSelected && (
                      <span className="text-[11px] font-semibold text-brand-green hidden sm:inline-block">
                        Active
                      </span>
                    )}
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${
                        isSelected
                          ? "text-brand-green translate-x-1"
                          : "text-brand-muted/40 group-hover:text-brand-green group-hover:translate-x-0.5"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Interactive Clinical Focus Board (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProblem.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="p-4 sm:p-6 lg:p-10 rounded-2xl bg-brand-warm-white border border-brand-border shadow-elevated relative overflow-hidden"
              >
                {/* Header Strip with Category & Fee */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-brand-border">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-brand-clay block mb-1">
                      {currentDetails.category}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-brand-green font-normal">
                      {activeProblem.label}
                    </h3>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-brand-muted block font-medium">
                      Baseline Guideline
                    </span>
                    <span className="text-sm font-serif font-semibold text-brand-green bg-brand-sage px-3 py-1 rounded-full border border-brand-green/20 inline-block mt-0.5">
                      {currentDetails.baselineFee}
                    </span>
                  </div>
                </div>

                {/* Concise Clinical Approach Statement */}
                <div className="mb-7">
                  <h4 className="text-xs uppercase tracking-wider text-brand-green font-bold mb-2.5">
                    Our Tooth-Preserving Clinical Approach
                  </h4>
                  <p className="text-base text-brand-ink/90 leading-relaxed font-normal">
                    {currentDetails.clinicalApproach}
                  </p>
                </div>

                {/* Diagnostic Specifications Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 lg:p-5 rounded-xl bg-white border border-brand-border text-xs mb-8">
                  <div className="space-y-1">
                    <span className="text-brand-muted font-medium block">Diagnostic Protocol:</span>
                    <p className="font-semibold text-brand-ink flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-brand-green shrink-0" />
                      <span>{currentDetails.diagnosticScope}</span>
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-brand-muted font-medium block">Session Commitment:</span>
                    <p className="font-semibold text-brand-ink flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-green shrink-0" />
                      <span>{currentDetails.typicalDuration}</span>
                    </p>
                  </div>
                </div>

                {/* High-Visibility Appointment Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleBookForConcern(activeProblem.targetService)}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 bg-brand-green hover:bg-brand-green-hover text-white text-xs uppercase tracking-wider font-semibold rounded-xl shadow-xs transition-colors cursor-pointer text-center"
                  >
                    <span>Request Appointment for This Concern</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleViewTreatmentSpecs(activeProblem.targetService)}
                    className="inline-flex items-center justify-center gap-1.5 py-4 px-5 bg-white hover:bg-brand-sage border border-brand-border text-brand-green text-xs font-semibold rounded-xl transition-colors cursor-pointer text-center"
                  >
                    <span>View Full Specs ↓</span>
                  </button>
                </div>

                {/* Honest Medical Guidance Note */}
                <p className="text-[11px] text-brand-muted mt-5 text-center font-normal">
                  Notice: Every smile is unique. Comprehensive treatment plans are determined strictly in person with Dr. Ananya Mehta following your 3D digital scan.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
