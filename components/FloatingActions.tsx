"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/site.config";
import { Phone, MessageSquare, Calendar, X } from "lucide-react";

export function FloatingActions() {
  const [showTooltip, setShowTooltip] = useState(true);

  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const form = document.querySelector("#book form");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting));
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const defaultWhatsappUrl = `https://wa.me/${siteConfig.clinic.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Marigold Dental Studio, I would like to book an appointment with Dr. Ananya Mehta."
  )}`;

  return (
    <>
      {/* ============================================================== */}
      {/* 1. DESKTOP FLOATING WHATSAPP PILL (Hidden on Mobile)           */}
      {/* ============================================================== */}
      <aside
        aria-label="Direct clinic WhatsApp chat"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-3"
      >
        {/* Subtle Tooltip */}
        {showTooltip && (
          <div className="bg-white/95 backdrop-blur-md border border-brand-border py-2 px-3.5 rounded-lg shadow-elevated text-xs text-brand-ink flex items-center gap-2 animate-in fade-in slide-in-from-right-2 duration-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Chat with Dr. Ananya&apos;s studio</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-brand-muted hover:text-brand-ink ml-1 cursor-pointer"
              aria-label="Dismiss chat tip"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* WhatsApp Icon Button */}
        <a
          href={defaultWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Marigold Dental Studio on WhatsApp"
          className="w-14 h-14 p-3.5 rounded-full bg-brand-green hover:bg-brand-green-hover text-white shadow-elevated flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand-green/40 cursor-pointer"
        >
          <MessageSquare className="w-6 h-6 text-white" strokeWidth={1.75} />
        </a>
      </aside>

      {/* ============================================================== */}
      {/* 2. MOBILE STICKY ACTION BAR: Call | WhatsApp | Book            */}
      {/* ============================================================== */}
      <nav
        aria-label="Quick mobile contact actions"
        data-form-visible={formVisible}
        className="mobile-contact-bar lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-lg border-t border-brand-border px-3 py-2 shadow-elevated pb-[max(0.6rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-3 gap-2.5 items-center">
          {/* Action 1: Call Clinic */}
          <a
            href={`tel:${siteConfig.clinic.contact.phoneRaw}`}
            className="flex flex-col items-center justify-center min-h-[48px] py-1 px-2 rounded-lg bg-brand-sage text-brand-green text-[11px] font-semibold border border-brand-border hover:bg-brand-sage/80 active:scale-95 transition-all text-center"
          >
            <Phone className="w-4 h-4 text-brand-green mb-0.5" strokeWidth={1.75} />
            <span>Call</span>
          </a>

          {/* Action 2: WhatsApp */}
          <a
            href={defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center min-h-[48px] py-1 px-2 rounded-lg bg-emerald-600 text-white text-[11px] font-semibold shadow-xs hover:bg-emerald-700 active:scale-95 transition-all text-center"
          >
            <MessageSquare className="w-4 h-4 mb-0.5" strokeWidth={2} />
            <span>WhatsApp</span>
          </a>

          {/* Action 3: Book Appointment */}
          <a
            href="#book"
            className="flex flex-col items-center justify-center min-h-[48px] py-1 px-2 rounded-lg bg-brand-green text-white text-[11px] font-semibold shadow-xs hover:bg-brand-green-hover active:scale-95 transition-all text-center"
          >
            <Calendar className="w-4 h-4 mb-0.5" strokeWidth={1.75} />
            <span>Book</span>
          </a>
        </div>
      </nav>
    </>
  );
}
