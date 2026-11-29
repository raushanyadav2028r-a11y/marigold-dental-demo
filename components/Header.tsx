"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { MessageSquare, Menu, X, ArrowUpRight } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${siteConfig.clinic.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Marigold Dental Studio, I would like to inquire about booking an appointment with Dr. Ananya Mehta."
  )}`;

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileMenuOpen) {
          setMobileMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      className={`py-2 lg:py-4 sticky top-0 z-40 transition-colors duration-200 after:absolute after:inset-0 after:pointer-events-none after:shadow-subtle after:transition-opacity after:duration-200 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-brand-border after:opacity-100"
          : "bg-brand-warm-white/90 backdrop-blur-sm border-b border-brand-border/60 after:opacity-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between max-lg:gap-1">
        {/* Left: Clinic Wordmark */}
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-[clamp(1.15rem,5.6vw,1.5rem)] leading-tight whitespace-nowrap sm:text-[1.65rem] lg:leading-8 tracking-tight text-brand-green group-hover:text-brand-green-hover transition-colors font-normal">
            {siteConfig.clinic.name}
          </span>
          <span className="text-[10px] tracking-[0.2em] max-sm:tracking-[0.08em] uppercase text-brand-muted font-medium -mt-0.5">
            Dr. Ananya Mehta · Ahmedabad
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8" aria-label="Main Navigation">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-brand-ink/80 hover:text-brand-green transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-brand-green hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: WhatsApp & Primary Book Button */}
        <div className="hidden sm:flex max-lg:ml-auto items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 max-lg:min-h-11 text-xs font-semibold text-brand-green hover:text-brand-green-hover transition-colors px-2.5 py-1.5"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5" strokeWidth={2} />
            <span>WhatsApp</span>
          </a>

          <a
            href="#book"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center max-lg:min-h-11 px-4 py-2.5 text-xs tracking-wider uppercase font-semibold text-white bg-brand-green hover:bg-brand-green-hover transition-colors rounded-md shadow-xs focus:outline-none focus:ring-2 focus:ring-brand-green/40"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex lg:hidden items-center shrink-0">
          <button
            ref={menuButton}
            aria-expanded={mobileMenuOpen}
            aria-controls="section-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="grid place-items-center min-w-11 min-h-11 p-2 text-brand-ink hover:text-brand-green"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div id="section-menu" data-open={mobileMenuOpen} aria-hidden={!mobileMenuOpen} className="lg:hidden absolute max-h-[calc(100dvh-5rem)] overflow-y-auto inset-x-0 top-[calc(100%+1px)] bg-brand-warm-white border-b border-brand-border shadow-elevated p-4 sm:p-6">
        <nav aria-label="Section navigation" className="flex flex-col gap-1">
          {siteConfig.navLinks.map((link) => (
            <a
              tabIndex={mobileMenuOpen ? 0 : -1}
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-serif text-brand-ink hover:text-brand-green flex items-center justify-between min-h-11 py-1.5 border-b border-brand-border"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-4 h-4 opacity-50" strokeWidth={1.5} />
            </a>
          ))}
        </nav>

        <div className="mt-6 pt-4 border-t border-brand-border space-y-3">
          <div className="text-xs text-brand-muted">
            <p className="font-semibold text-brand-ink">{siteConfig.clinic.address.line1}</p>
            <p>{siteConfig.clinic.address.line2}</p>
            <p className="mt-1 text-brand-green font-medium">{siteConfig.clinic.hours.weekdays}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              tabIndex={mobileMenuOpen ? 0 : -1}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 border border-brand-border text-brand-ink text-xs font-semibold rounded-md bg-white hover:bg-brand-sage transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-brand-green" strokeWidth={2} />
              <span>WhatsApp</span>
            </a>
            <a
              tabIndex={mobileMenuOpen ? 0 : -1}
              href="#book"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center py-2.5 px-3 bg-brand-green text-white text-xs font-semibold rounded-md hover:bg-brand-green-hover transition-colors"
            >
              Book Visit
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
