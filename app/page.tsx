import React from "react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProblemSelector } from "@/components/ProblemSelector";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { DoctorTrust } from "@/components/DoctorTrust";
import { PatientExperience } from "@/components/PatientExperience";
import { TrustAndGallery } from "@/components/TrustAndGallery";
import { AppointmentBooking } from "@/components/AppointmentBooking";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand-green">
        Skip to main content
      </a>
      {/* 1. Professional Sticky Header & Top Information Strip */}
      <AnnouncementBar />
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* 2. Hero with Doctor, Clinic Identity, Location, and Appointment CTAs */}
        <Hero />

        {/* 3. Interactive "What brings you in today?" Problem Selector */}
        <ProblemSelector />

        {/* 4. Dental Treatment Services (01 - 06 Structured List with Technology & Costs) */}
        <TreatmentsSection />

        {/* 5. Doctor Profile and Clinic Introduction (Portrait + Modern Clinic Interior) */}
        <DoctorTrust />

        {/* 6. Simple Patient Journey (4-Step Roadmap) */}
        <PatientExperience />

        {/* 7. Genuine-Review-Ready Trust Section & Treatment Gallery (Interactive Before/After) */}
        <TrustAndGallery />

        {/* 8 & 9. Simple Appointment Booking Form + Clinic Contact Information & Google Maps */}
        <AppointmentBooking />

        {/* 10. Frequently Asked Questions (Accordion) */}
        <FaqAccordion />
      </main>

      {/* 11. Clean Premium Deep-Green Footer */}
      <Footer />

      {/* Persistent Conversion: Floating Desktop WhatsApp & Mobile Sticky Bar (Call | WhatsApp | Book) */}
      <FloatingActions />
    </div>
  );
}
