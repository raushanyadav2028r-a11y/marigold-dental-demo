"use client";

import React, { useState } from "react";
import { siteConfig } from "@/site.config";
import { FadeIn } from "@/components/ui/motion";
import { MapPin, Clock, Phone, Navigation, MessageSquare, AlertCircle, Shield, CheckCircle2, ArrowRight } from "lucide-react";

const consultation = "Initial Consultation & 3D Scan (₹1,000)";

export function AppointmentBooking() {
  const [formState, setFormState] = useState({
    patientName: "",
    phone: "",
    service: consultation,
    preferredDate: "",
    preferredTime: "Morning (10:00 AM – 1:30 PM)",
    notes: "",
  });

  const [errors, setErrors] = useState<{
    patientName?: string;
    phone?: string;
  }>({});

  const [draftOpened, setDraftOpened] = useState(false);

  const validatePhone = (phoneStr: string): boolean => {
    const cleaned = phoneStr.replace(/[\s()-]/g, "");
    return /^(?:\+?91)?\d{10}$/.test(cleaned);
  };

  const handleBooking = () => {
    const newErrors: { patientName?: string; phone?: string } = {};

    if (!formState.patientName.trim() || formState.patientName.trim().length < 2) {
      newErrors.patientName = "Please enter your full name (at least 2 characters).";
    }

    if (!formState.phone.trim() || !validatePhone(formState.phone)) {
      newErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      document.getElementById(newErrors.patientName ? "patientName" : "phone")?.focus();
      return;
    }

    setErrors({});

    const url = siteConfig.createWhatsAppLink({
      patientName: formState.patientName.trim(),
      phone: formState.phone.trim(),
      service: formState.service,
      preferredDate: formState.preferredDate.trim() || "Earliest convenient slot",
      preferredTime: formState.preferredTime,
      notes: formState.notes.trim() || undefined,
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setDraftOpened(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleBooking();
  };

  return (
    <section id="book" className="py-14 sm:py-16 lg:py-36 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="max-w-2xl mb-8 sm:mb-10 lg:mb-16">
            <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
              <span className="w-6 h-[1.5px] bg-brand-green" />
              <span>Consultations &amp; Studio Visits</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
              Request your appointment.
            </h2>
            <p className="text-base text-brand-muted leading-relaxed font-normal">
              Share your details below to schedule an unhurried consultation with Dr. Ananya Mehta. Our clinical reception confirms every slot directly.
            </p>
          </div>
        </FadeIn>

        {/* Asymmetrical Grid: Appointment Form (7 cols) + Clinic Info & Map (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Booking Form */}
          <FadeIn className="lg:col-span-7 bg-brand-warm-white p-4 sm:p-6 lg:p-12 rounded-3xl border border-brand-border shadow-elevated">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between pb-6 mb-8 border-b border-brand-border">
              <div>
                <h3 className="font-serif text-2xl text-brand-green font-normal">
                  Appointment Request Form
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">
                  Both buttons prepare a WhatsApp message for reception.
                </p>
              </div>
              <span className="text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full bg-brand-sage text-brand-green border border-brand-border/60">
                Direct Clinic Request
              </span>
            </div>

            <form onSubmit={handleSubmit} onChange={() => setDraftOpened(false)} noValidate className="space-y-6">
              {/* Field 1: Patient Name */}
              <div>
                <label htmlFor="patientName" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-2">
                  1. Full Name <span className="text-brand-clay">*</span>
                </label>
                <input
                  type="text"
                  id="patientName"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.patientName)}
                  aria-describedby={errors.patientName ? "patientName-error" : undefined}
                  required
                  placeholder="e.g. Priyal Shah"
                  value={formState.patientName}
                  onChange={(e) => {
                    setFormState({ ...formState, patientName: e.target.value });
                    if (errors.patientName) setErrors({ ...errors, patientName: undefined });
                  }}
                  className={`w-full min-w-0 px-3 lg:px-4 py-3.5 rounded-xl bg-white border text-brand-ink text-base lg:text-sm transition-colors focus:outline-none focus:ring-2 ${
                    errors.patientName
                      ? "border-red-500 focus:ring-red-400/40"
                      : "border-brand-border focus:border-brand-green focus:ring-brand-green/20"
                  }`}
                />
                {errors.patientName && (
                  <p id="patientName-error" role="alert" className="mt-2 text-xs text-red-600 flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.patientName}</span>
                  </p>
                )}
              </div>

              {/* Field 2: Mobile Number */}
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-2">
                  2. Mobile Number (WhatsApp) <span className="text-brand-clay">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  required
                  placeholder="+91 98250 00000"
                  value={formState.phone}
                  onChange={(e) => {
                    setFormState({ ...formState, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  className={`w-full min-w-0 px-3 lg:px-4 py-3.5 rounded-xl bg-white border text-brand-ink text-base lg:text-sm transition-colors focus:outline-none focus:ring-2 ${
                    errors.phone
                      ? "border-red-500 focus:ring-red-400/40"
                      : "border-brand-border focus:border-brand-green focus:ring-brand-green/20"
                  }`}
                />
                {errors.phone && (
                  <p id="phone-error" role="alert" className="mt-2 text-xs text-red-600 flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Field 3: Dental Concern / Treatment */}
              <div>
                <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-2">
                  3. Dental Concern / Treatment
                </label>
                <div className="booking-select">
                  <span aria-hidden="true" className="booking-select-value">{formState.service}</span>
                  <select
                    id="service"
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    className="w-full min-w-0 px-3 lg:px-4 py-3.5 rounded-xl bg-white border border-brand-border text-brand-ink text-base lg:text-sm focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 transition-colors"
                  >
                    <option value={consultation}>
                      Initial Comprehensive Consultation &amp; 3D Scan (₹1,000)
                    </option>
                    {siteConfig.services.map((svc) => (
                      <option key={svc.id} value={`${svc.title} (${svc.startingPrice})`}>
                        {svc.title} — {svc.startingPrice}
                      </option>
                    ))}
                    <option value="Tooth Pain / Emergency Relief">
                      Tooth Pain / Emergency Relief
                    </option>
                    <option value="Second Opinion on Dental Plan">
                      Second Opinion on Ongoing Treatment
                    </option>
                  </select>
                </div>
              </div>

              {/* Field 4 & 5: Preferred Date & Preferred Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="preferredDate" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-2">
                    4. Preferred Date
                  </label>
                  <input
                    type="text"
                    id="preferredDate"
                    placeholder="e.g. Tomorrow or Friday"
                    value={formState.preferredDate}
                    onChange={(e) => setFormState({ ...formState, preferredDate: e.target.value })}
                    className="w-full min-w-0 px-3 lg:px-4 py-3.5 rounded-xl bg-white border border-brand-border text-brand-ink text-base lg:text-sm focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="preferredTime" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-2">
                    5. Preferred Time Window
                  </label>
                  <div className="booking-select">
                    <span aria-hidden="true" className="booking-select-value">{formState.preferredTime}</span>
                    <select
                      id="preferredTime"
                      value={formState.preferredTime}
                      onChange={(e) => setFormState({ ...formState, preferredTime: e.target.value })}
                      className="w-full min-w-0 px-3 lg:px-4 py-3.5 rounded-xl bg-white border border-brand-border text-brand-ink text-base lg:text-sm focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 transition-colors"
                    >
                      <option value="Morning (10:00 AM – 1:30 PM)">Morning (10:00 AM – 1:30 PM)</option>
                      <option value="Afternoon (3:30 PM – 5:30 PM)">Afternoon (3:30 PM – 5:30 PM)</option>
                      <option value="Evening (5:30 PM – 8:00 PM)">Evening (5:30 PM – 8:00 PM)</option>
                      <option value="Earliest Available">Earliest Available</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <label htmlFor="notes" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-2">
                  Clinical Notes / Past Anxiety (Optional)
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  placeholder="e.g. Mild sensitivity in lower tooth, past dental fear, or prior digital X-rays available."
                  value={formState.notes}
                  onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                  className="w-full min-w-0 px-3 lg:px-4 py-3 rounded-xl bg-white border border-brand-border text-brand-ink text-base lg:text-sm focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 transition-colors resize-none max-sm:min-h-[6.25rem]"
                />
              </div>

              {/* Form Action Buttons: Primary & Secondary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <button
                  type="submit"
                  className="booking-action w-full inline-flex items-center justify-center gap-2 py-4 px-6 bg-brand-green hover:bg-brand-green-hover text-white text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-xl shadow-elevated transition-all focus:outline-none focus:ring-2 focus:ring-brand-green/40 cursor-pointer disabled:opacity-70 text-center"
                >
                  <span>Request Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="submit"
                  className="booking-action w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-white hover:bg-brand-sage border border-brand-border text-brand-green text-xs sm:text-sm font-semibold tracking-wide rounded-xl shadow-xs transition-colors cursor-pointer text-center"
                >
                  <MessageSquare className="w-4 h-4 text-brand-green" strokeWidth={2} />
                  <span>Continue on WhatsApp</span>
                </button>
              </div>

              {draftOpened && (
                <div role="status" className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2.5 animate-in fade-in duration-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Send the prepared message in WhatsApp so reception can confirm an available time.</span>
                </div>
              )}

              {/* Confirmation Notice & Privacy Reassurance */}
              <div className="pt-2 text-center space-y-1.5">
                <p className="text-[11px] text-brand-muted leading-relaxed">
                  Notice: An appointment request is not a confirmed booking until our clinic team contacts you directly to assign and verify your exact time slot.
                </p>
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-brand-muted/70">
                  <Shield className="w-3.5 h-3.5 text-brand-green shrink-0" />
                  <span>Strict patient confidentiality. Zero promotional spam.</span>
                </div>
              </div>
            </form>
          </FadeIn>

          {/* Right Column: Clinic Phone, WhatsApp, Full Address, Opening Hours, Landmark, Map & Directions */}
          <div className="lg:col-span-5 space-y-6">
            {/* Studio Info Card */}
            <div className="p-4 sm:p-6 lg:p-8 rounded-3xl bg-brand-warm-white border border-brand-border shadow-xs">
              <h3 className="font-serif text-2xl text-brand-green font-normal mb-6">
                Marigold Dental Studio
              </h3>

              <div className="space-y-4 text-base lg:text-sm text-brand-ink/85">
                {/* Contact Shortcuts */}
                <div className="space-y-3 pb-5 border-b border-brand-border">
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-brand-sage text-brand-green flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="text-brand-muted text-xs block">Direct Reception:</span>
                      <a href={`tel:${siteConfig.clinic.contact.phoneRaw}`} className="max-lg:inline-flex max-lg:items-center max-lg:min-h-11 font-semibold text-brand-green hover:underline">
                        {siteConfig.clinic.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4 h-4" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="text-brand-muted text-xs block">Studio WhatsApp:</span>
                      <a
                        href={`https://wa.me/${siteConfig.clinic.contact.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="max-lg:inline-flex max-lg:items-center max-lg:min-h-11 font-semibold text-brand-green hover:underline"
                      >
                        {siteConfig.clinic.contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Full Address & Landmark */}
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-brand-sage text-brand-green flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-ink">{siteConfig.clinic.address.line1}</p>
                    <p>{siteConfig.clinic.address.line2}</p>
                    <p>{siteConfig.clinic.address.city}, {siteConfig.clinic.address.state} {siteConfig.clinic.address.pincode}</p>
                    <span className="inline-block mt-1 text-[11px] text-brand-clay font-semibold">
                      Landmark: {siteConfig.clinic.address.landmark} (Valet Parking Available)
                    </span>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-brand-border">
                  <div className="w-8 h-8 rounded-lg bg-brand-sage text-brand-green flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-ink">{siteConfig.clinic.hours.weekdays}</p>
                    <p className="text-xs text-brand-muted mt-0.5">{siteConfig.clinic.hours.lunchBreak}</p>
                    <p className="text-xs text-brand-green font-medium mt-1">{siteConfig.clinic.hours.walkInPolicy}</p>
                  </div>
                </div>
              </div>

              {/* Directions Button */}
              <div className="mt-8 pt-5 border-t border-brand-border">
                <a
                  href={siteConfig.clinic.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-brand-sage hover:bg-brand-sage/80 border border-brand-border text-brand-green text-xs uppercase tracking-wider font-semibold rounded-xl transition-colors shadow-xs"
                >
                  <Navigation className="w-4 h-4 text-brand-green" strokeWidth={1.75} />
                  <span>Get Driving Directions (Google Maps)</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map Preview */}
            <div className="rounded-3xl overflow-hidden border border-brand-border shadow-xs w-full aspect-[16/10] max-lg:min-h-48 bg-brand-sage relative">
              <iframe
                title="Marigold Dental Studio Bodakdev Location Map"
                src={siteConfig.clinic.links.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale contrast-[0.95] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
