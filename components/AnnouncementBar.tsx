import React from "react";
import { siteConfig } from "@/site.config";
import { Phone, Clock, MapPin } from "lucide-react";

export function AnnouncementBar() {
  const { topInfoStrip } = siteConfig.clinic;

  return (
    <aside
      aria-label="Clinic information and operating schedule"
      className="bg-brand-green text-brand-warm-white text-xs tracking-wide py-2 px-4 transition-colors border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Location & Timings */}
        <div className="flex items-center gap-3 max-lg:flex-wrap max-lg:gap-x-3 max-lg:gap-y-1 lg:whitespace-nowrap">
          <span className="flex items-center gap-1.5 font-medium text-brand-warm-white/95">
            <MapPin className="w-3.5 h-3.5 shrink-0 opacity-80" strokeWidth={1.5} />
            <span>{topInfoStrip.cityState}</span>
          </span>
          <span className="hidden lg:inline opacity-40">·</span>
          <span className="flex items-center gap-1.5 font-light opacity-90">
            <Clock className="w-3.5 h-3.5 shrink-0 opacity-80" strokeWidth={1.5} />
            <span>{topInfoStrip.timings}</span>
          </span>
        </div>

        {/* Right: Phone & Emergency Alert */}
        <div className="hidden lg:flex items-center gap-4 shrink-0 text-xs">
          <span className="text-brand-warm-white/70">{topInfoStrip.emergencyNotice}</span>
          <span className="opacity-30">|</span>
          <a
            href={`tel:${siteConfig.clinic.contact.phoneRaw}`}
            className="flex items-center gap-1.5 hover:text-brand-clay transition-colors font-semibold"
          >
            <Phone className="w-3 h-3" strokeWidth={1.75} />
            <span>{topInfoStrip.phone}</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
