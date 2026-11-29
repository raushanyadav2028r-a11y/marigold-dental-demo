"use client";

import React, { useState } from "react";
import { siteConfig } from "@/site.config";
import { MapPin, Clock, Phone, Navigation, MessageSquare, AlertCircle, Shield, CheckCircle2 } from "lucide-react";

export function BookingAndVisit() {
  const [formState, setFormState] = useState({
    patientName: "",
    phone: "",
    service: siteConfig.services[0].title,
    preferredDate: "",
    preferredContactMethod: "WhatsApp",
    notes: "",
  });

  const [errors, setErrors] = useState<{
    patientName?: string;
    phone?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validatePhone = (phoneStr: string): boolean => {
    const cleaned = phoneStr.replace(/[\s\-\+\(\)]/g, "");
    return /^\d{10,13}$/.test(cleaned);
  };

  const handleBooking = (targetChannel: "form" | "whatsapp") => {
    const newErrors: { patientName?: string; phone?: string } = {};

    if (!formState.patientName.trim() || formState.patientName.trim().length < 2) {
      newErrors.patientName = "Please enter your full name (at least 2 characters).";
    }

    if (!formState.phone.trim() || !validatePhone(formState.phone)) {
      newErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const contactNote = `Preferred contact: ${formState.preferredContactMethod}${formState.notes.trim() ? ` | ${formState.notes.trim()}` : ""}`;
    const url = siteConfig.createWhatsAppLink({
      patientName: formState.patientName.trim(),
      phone: formState.phone.trim(),
      service: formState.service,
      preferredDate: formState.preferredDate.trim() || "Earliest convenient slot",
      notes: contactNote,
    });

    setSubmitSuccess(true);

    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setIsSubmitting(false);
    }, 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleBooking("form");
  };

  return (
    <section id="book" className="py-20 lg:py-28 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-brand-green mb-3">
            <span className="w-6 h-[1.5px] bg-brand-green" />
            <span>Consultation & Visits</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-green mb-4 font-normal">
            Let&apos;s find a convenient time for your visit.
          </h2>
          <p className="text-base text-brand-muted leading-relaxed font-normal">
            Share a few details and our clinic team can help arrange your appointment.
          </p>
        </div>

        {/* Asymmetrical Grid: Appointment Form (7 cols) + Clinic Info & Map (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-7 bg-brand-warm-white p-7 sm:p-10 rounded-2xl border border-brand-border shadow-xs">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-brand-border">
              <div>
                <h3 className="font-serif text-2xl text-brand-green font-normal">
                  Appointment Request
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">
                  Direct connection with Marigold Dental Studio team.
                </p>
              </div>
              <span className="text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded bg-brand-sage text-brand-green">
                Direct Clinic Request
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Field 1 & 2: Name & Mobile Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="patientName" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-1.5">
                    Full Name <span className="text-brand-clay">*</span>
                  </label>
                  <input
                    type="text"
                    id="patientName"
                    required
                    placeholder="e.g. Priyal Shah"
                    value={formState.patientName}
                    onChange={(e) => {
                      setFormState({ ...formState, patientName: e.target.value });
                      if (errors.patientName) setErrors({ ...errors, patientName: undefined });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-md bg-white border text-brand-ink text-sm transition-colors focus:outline-none focus:ring-2 ${
                      errors.patientName
                        ? "border-red-500 focus:ring-red-400/40"
                        : "border-brand-border focus:ring-brand-green/30"
                    }`}
                  />
                  {errors.patientName && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.patientName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-1.5">
                    Mobile Number <span className="text-brand-clay">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="+91 98250 00000"
                    value={formState.phone}
                    onChange={(e) => {
                      setFormState({ ...formState, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-md bg-white border text-brand-ink text-sm transition-colors focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? "border-red-500 focus:ring-red-400/40"
                        : "border-brand-border focus:ring-brand-green/30"
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Field 3: Treatment Required */}
              <div>
                <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-1.5">
                  Treatment Required
                </label>
                <select
                  id="service"
                  value={formState.service}
                  onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-brand-border text-brand-ink text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/30 transition-colors"
                >
                  <option value="Initial Consultation & 3D Scan (₹1,000)">
                    Initial Comprehensive Consultation & 3D Scan (₹1,000)
                  </option>
                  {siteConfig.services.map((svc) => (
                    <option key={svc.id} value={`${svc.title} (${svc.startingPrice})`}>
                      {svc.title} — {svc.startingPrice}
                    </option>
                  ))}
                  <option value="Second Opinion on Dental Plan">
                    Second Opinion on Ongoing Treatment
                  </option>
                  <option value="Acute Toothache / Emergency">
                    Acute Toothache / Emergency Relief
                  </option>
                </select>
              </div>

              {/* Field 4 & 5: Preferred Date & Preferred Contact Method */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="preferredDate" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="text"
                    id="preferredDate"
                    placeholder="e.g. Tomorrow or Friday afternoon"
                    value={formState.preferredDate}
                    onChange={(e) => setFormState({ ...formState, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md bg-white border border-brand-border text-brand-ink text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/30 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="preferredContactMethod" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-1.5">
                    Preferred Contact Method
                  </label>
                  <select
                    id="preferredContactMethod"
                    value={formState.preferredContactMethod}
                    onChange={(e) => setFormState({ ...formState, preferredContactMethod: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md bg-white border border-brand-border text-brand-ink text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/30 transition-colors"
                  >
                    <option value="WhatsApp">WhatsApp Message</option>
                    <option value="Phone Call">Direct Phone Call</option>
                  </select>
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <label htmlFor="notes" className="block text-xs font-semibold uppercase tracking-wider text-brand-ink mb-1.5">
                  Anything you would like our doctor to know? (Optional)
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  placeholder="e.g. Mild pain in upper right tooth, dental anxiety, or prior X-rays available."
                  value={formState.notes}
                  onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-md bg-white border border-brand-border text-brand-ink text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/30 transition-colors resize-none"
                />
              </div>

              {/* Form Action Buttons (Main Button & Secondary WhatsApp Action) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-brand-green hover:bg-brand-green-hover text-white text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-md shadow-xs transition-all focus:outline-none focus:ring-2 focus:ring-brand-green/40 cursor-pointer disabled:opacity-70 text-center"
                >
                  <span>{isSubmitting ? "Submitting..." : "Request Appointment"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleBooking("whatsapp")}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-white hover:bg-brand-sage border border-brand-border text-brand-green text-xs sm:text-sm font-semibold tracking-wide rounded-md shadow-xs transition-colors cursor-pointer text-center"
                >
                  <MessageSquare className="w-4 h-4 text-brand-green" strokeWidth={2} />
                  <span>Book via WhatsApp</span>
                </button>
              </div>

              {submitSuccess && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-md text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Your request has been prepared and opened in WhatsApp for instant clinic review.</span>
                </div>
              )}

              {/* Explicit Booking Clarification & Privacy Reassurance */}
              <div className="pt-2 text-center space-y-1">
                <p className="text-[11px] text-brand-muted">
                  Notice: An appointment request is not a confirmed booking until our clinic team contacts you to verify your time slot.
                </p>
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-brand-muted/70">
                  <Shield className="w-3 h-3 text-brand-green shrink-0" />
                  <span>We respect your privacy. No promotional spam.</span>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Clinic Phone, WhatsApp, Address, Timings, Landmark, Map & Directions */}
          <div className="lg:col-span-5 space-y-6">
            {/* Studio Info Card */}
            <div className="p-7 rounded-2xl bg-brand-warm-white border border-brand-border shadow-xs">
              <h3 className="font-serif text-2xl text-brand-green font-normal mb-5">
                Marigold Dental Studio
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-brand-ink/85">
                {/* Contact Shortcuts */}
                <div className="space-y-2 pb-4 border-b border-brand-border">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-brand-green shrink-0" strokeWidth={1.75} />
                    <div>
                      <span className="text-brand-muted text-xs block">Phone:</span>
                      <a href={`tel:${siteConfig.clinic.contact.phoneRaw}`} className="font-semibold text-brand-green hover:underline">
                        {siteConfig.clinic.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <MessageSquare className="w-4 h-4 text-brand-green shrink-0" strokeWidth={1.75} />
                    <div>
                      <span className="text-brand-muted text-xs block">WhatsApp:</span>
                      <a
                        href={`https://wa.me/${siteConfig.clinic.contact.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-green hover:underline"
                      >
                        {siteConfig.clinic.contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Address & Landmark */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="font-semibold text-brand-ink">{siteConfig.clinic.address.line1}</p>
                    <p>{siteConfig.clinic.address.line2}</p>
                    <p>{siteConfig.clinic.address.city}, {siteConfig.clinic.address.state} {siteConfig.clinic.address.pincode}</p>
                    <span className="inline-block mt-1 text-[11px] text-brand-clay font-semibold">
                      Landmark: {siteConfig.clinic.address.landmark}
                    </span>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3 pt-3 border-t border-brand-border">
                  <Clock className="w-4 h-4 text-brand-green shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <p className="font-semibold text-brand-ink">{siteConfig.clinic.hours.weekdays}</p>
                    <p className="text-xs text-brand-muted mt-0.5">{siteConfig.clinic.hours.lunchBreak}</p>
                    <p className="text-xs text-brand-green font-medium mt-1">{siteConfig.clinic.hours.walkInPolicy}</p>
                  </div>
                </div>
              </div>

              {/* Directions Button */}
              <div className="mt-6 pt-4 border-t border-brand-border">
                <a
                  href={siteConfig.clinic.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-brand-sage hover:bg-brand-sage/80 border border-brand-border text-brand-green text-xs uppercase tracking-wider font-semibold rounded-md transition-colors shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-brand-green" strokeWidth={1.75} />
                  <span>Get Driving Directions (Google Maps)</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map Preview */}
            <div className="rounded-2xl overflow-hidden border border-brand-border shadow-xs aspect-[16/10] bg-brand-sage relative">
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
