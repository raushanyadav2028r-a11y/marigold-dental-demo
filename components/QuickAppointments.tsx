"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { Sparkles, AlertCircle, Smile, ShieldCheck, Stethoscope, ArrowRight } from "lucide-react";

export function QuickAppointments() {
  const getIcon = (id: string) => {
    switch (id) {
      case "tooth-pain":
        return <AlertCircle className="w-5 h-5 text-brand-clay" strokeWidth={1.75} />;
      case "check-up":
        return <ShieldCheck className="w-5 h-5 text-brand-green" strokeWidth={1.75} />;
      case "missing-teeth":
        return <Stethoscope className="w-5 h-5 text-brand-green" strokeWidth={1.75} />;
      case "aligners":
        return <Smile className="w-5 h-5 text-brand-green" strokeWidth={1.75} />;
      case "smile-concerns":
        return <Sparkles className="w-5 h-5 text-brand-clay" strokeWidth={1.75} />;
      default:
        return <Stethoscope className="w-5 h-5 text-brand-green" strokeWidth={1.75} />;
    }
  };

  const handleSelectConcern = (targetService: string) => {
    const bookSection = document.getElementById("book");
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: "smooth" });
      const selectElement = document.getElementById("service") as HTMLSelectElement | null;
      if (selectElement) {
        for (let i = 0; i < selectElement.options.length; i++) {
          if (selectElement.options[i].text.includes(targetService) || selectElement.options[i].value.includes(targetService)) {
            selectElement.selectedIndex = i;
            selectElement.dispatchEvent(new Event("change", { bubbles: true }));
            break;
          }
        }
      }
    }
  };

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-clay block mb-2">
              Quick Appointment Access
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-green tracking-tight font-normal">
              How can we help you today?
            </h2>
          </div>
          <p className="text-sm text-brand-muted max-w-md font-normal">
            Select what brings you to the clinic to view treatment details or prefill your appointment request.
          </p>
        </div>

        {/* 5 Shortcut Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {siteConfig.patientProblems.map((concern) => (
            <button
              key={concern.id}
              onClick={() => handleSelectConcern(concern.targetService)}
              className="group p-5 rounded-xl bg-brand-warm-white hover:bg-brand-sage/60 border border-brand-border hover:border-brand-green/30 text-left transition-all duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-green/40 shadow-xs"
            >
              <div>
                <div className="p-2.5 rounded-lg bg-white border border-brand-border/80 w-fit mb-3.5 group-hover:scale-105 transition-transform">
                  {getIcon(concern.id)}
                </div>
                <h3 className="font-semibold text-base text-brand-ink group-hover:text-brand-green transition-colors mb-1">
                  {concern.label}
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed font-normal">
                  {concern.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs font-semibold text-brand-green group-hover:text-brand-green-hover">
                <span>Select concern</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>

        {/* Action Strip */}
        <div className="mt-8 p-4 sm:p-5 rounded-xl bg-brand-sage/60 border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-brand-ink">
            <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
            <span className="font-medium">
              Not sure which service you need? Schedule a general consultation and Dr. Ananya will guide you.
            </span>
          </div>
          <a
            href="#book"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-semibold uppercase tracking-wider rounded-md whitespace-nowrap transition-colors"
          >
            <span>Request an Appointment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
