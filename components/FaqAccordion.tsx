"use client";

import React, { useState } from "react";
import { siteConfig } from "@/site.config";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { Plus, Minus, MessageSquare, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FaqAccordion() {
  const [openIds, setOpenIds] = useState<string[]>([siteConfig.faqs[0].id]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" className="py-14 sm:py-16 lg:py-28 bg-brand-warm-white border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10 lg:mb-16">
            <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
              <span className="w-6 h-[1.5px] bg-brand-green" />
              <span>Frequently Asked Questions</span>
              <span className="w-6 h-[1.5px] bg-brand-green" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
              Questions patients often ask.
            </h2>
            <p className="text-base text-brand-muted leading-relaxed font-normal">
              Clear, honest answers about our consultation process, pain management, visits, and fees.
            </p>
          </div>
        </FadeIn>

        {/* Accordion Stack */}
        <div className="space-y-3.5">
          {siteConfig.faqs.map((faq, index: number) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-white border-brand-green/40 shadow-xs"
                    : "bg-white/70 border-brand-border hover:border-brand-green/30"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    id={`faq-question-${faq.id}`}
                    className="w-full text-left py-4 lg:py-5 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-serif text-brand-green/50 font-light w-5">
                        0{index + 1}
                      </span>
                      <span className="font-serif text-lg sm:text-xl text-brand-green font-normal leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <div className="w-7 h-7 rounded-full bg-brand-sage flex items-center justify-center shrink-0 text-brand-green transition-transform duration-200">
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={2} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={2} />
                      )}
                    </div>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-question-${faq.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-4 sm:px-6 lg:px-8 pb-5 lg:pb-6 pt-2 text-base text-brand-ink/80 leading-relaxed font-normal border-t border-brand-border/60">
                        <p className="max-w-3xl">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Direct doctor contact strip */}
        <div className="mt-12 text-center text-xs text-brand-muted flex items-center justify-center gap-2 flex-wrap">
          <span>Still have a question about your dental care?</span>
          <a
            href={`https://wa.me/${siteConfig.clinic.contact.whatsappNumber}?text=${encodeURIComponent(
              "Hello Dr. Ananya, I have a question regarding dental care at Marigold Dental Studio."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center max-lg:min-h-11 gap-1.5 text-brand-green hover:underline font-semibold"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat with our team on WhatsApp →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
