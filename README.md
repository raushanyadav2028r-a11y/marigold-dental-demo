# Marigold Dental Studio — Modern Premium Indian Dental Website

> A high-conversion, editorial, single-page dental studio website crafted for private dental clinics in Ahmedabad and across India. Engineered with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 1. Creative Direction: "Modern Premium Indian Dental Studio"

This design represents a bespoke agency-grade digital experience for successful private dental practices:
- **Visual Balance**: 70% clean, modern healthcare clarity · 20% sophisticated editorial typography · 10% premium visual detailing.
- **Palette Rhythm**:
  - Primary Deep Green: `#17473F` (Navigation, headings, footer)
  - Dark Ink: `#202B28` (Readable, high-contrast body text)
  - Warm White: `#FAFAF7` (Hero, FAQ, and soft surface base)
  - Pure Surface: `#FFFFFF` (Quick appointment cards, doctor profile, booking section)
  - Pale Sage: `#EFF4F0` (Dental treatments & pricing contrast background)
  - Soft Neutral: `#F2F0EB` (Patient experience timeline)
  - Muted Clay Accent: `#C77A57` (Subtle CTA highlights)
  - Hairline Borders: `#E5E8E3`
- **Typography Scale**:
  - Headings: `DM Serif Display` (Google Font)
  - Body & UI: `Manrope` (Google Font, humanist sans-serif with high legibility)
- **Authentic Clinical Photography**:
  - Real human interaction: Doctor consulting comfortably with patient in clinic (`photo-1588776814546-1ffcf47267a5`).
  - Professional doctor portrait in clinical attire (`photo-1559839734-2b71ea197ec2`).
  - Modern Indian clinic operatory interior (`photo-1629909615184-74f495363b67`).
  - Interactive Before/After slider with clear illustrative case labelling.

---

## 2. Section Architecture (Single Page Flow)

1. **Top Information Strip (`AnnouncementBar.tsx`)**: City/State, operating hours, direct phone, and emergency alert.
2. **Sticky Navigation (`Header.tsx`)**: Clinic wordmark, links, WhatsApp button, primary "Book Appointment" CTA, and responsive mobile menu drawer.
3. **Hero Section (`Hero.tsx`)**:
   - Left: Label `PRIVATE DENTAL PRACTICE · AHMEDABAD`, headline `"Dental care that puts you at ease."`, supporting text, primary "Book an Appointment", secondary "WhatsApp the Clinic", phone & location.
   - Right: Real doctor-patient consultation photograph with floating patient-first reassurance badge.
   - Below Hero: 4-pillar trust strip (Doctor-led consultations, Personalised plans, Clear explanations, Convenient booking).
4. **Quick Appointment Access (`QuickAppointments.tsx`)**:
   - Headline: `"How can we help you today?"`
   - 5 direct concern shortcuts: *Tooth Pain*, *Routine Check-up*, *Missing Teeth*, *Braces & Aligners*, *Smile Concerns*. Selecting any card preselects the concern in the booking form.
5. **Dental Treatments (`ServicesList.tsx`)**:
   - Headline: `"Care for every kind of smile."`
   - Background: Pale Sage (`#EFF4F0`) for section contrast.
   - 6 procedures (01 Dental Implants, 02 Root Canal Treatment, 03 Smile Design & Veneers, 04 Clear Aligners & Braces, 05 Teeth Cleaning & Whitening, 06 Preventive & Family Dentistry).
   - Expandable details, baseline pricing estimates, photographic thumbnails, and direct enquiry CTAs.
6. **Doctor and Clinic Section (`DoctorPhilosophy.tsx`)**:
   - Headline: `"Care you can feel confident about."`
   - Background: Pure White (`#FFFFFF`).
   - Dr. Ananya Mehta portrait + secondary modern clinic interior photograph.
   - Academic qualifications (BDS, MDS Manipal, FICOI USA, DSD Spain), 12+ years experience, personal philosophy, handwritten signature, and GSDC Reg. #A-14289.
7. **Patient Experience (`PatientJourney.tsx`)**:
   - Headline: `"From your first call to your follow-up."`
   - Background: Soft Neutral (`#F2F0EB`).
   - 4-step sequence: *01 Get in Touch*, *02 Consultation*, *03 Treatment Plan*, *04 Ongoing Care*.
8. **Treatment Photography / Smile Gallery (`SmileGallery.tsx`)**:
   - Headline: `"Thoughtful care. Natural-looking results."`
   - Interactive Before/After comparison slider (mouse drag, touch drag, keyboard arrow keys).
   - Clearly labelled illustrative demo cases (Smile Design, Tooth Replacement, Dental Restorations).
9. **Patient Trust & Feedback (`PatientWords.tsx`)**:
   - Headline: `"Your comfort matters at every step."`
   - Background: Pure White (`#FFFFFF`).
   - Staggered testimonials with tonal initials, treatment categories, and verified review indicators.
10. **Transparent Treatment Information (`PricingTransparency.tsx`)**:
    - Headline: `"Know what to expect before treatment."`
    - Background: Pale Sage (`#EFF4F0`).
    - Consultation fee highlight (₹1,000 adjusted against treatment), fee schedule, 0% No-Cost EMI, and insurance reimbursement guidance.
11. **Frequently Asked Questions (`FaqAccordion.tsx`)**:
    - Headline: `"Questions patients often ask."`
    - Accessible WAI-ARIA accordion covering booking, first consult, pain management, root canals, costs, and clinic hours.
12. **Appointment Booking (`BookingAndVisit.tsx`)**:
    - Headline: `"Let's find a convenient time for your visit."`
    - Client-side form validation (Full Name, 10-digit mobile number, treatment, preferred date, contact method).
    - Dual actions: "Request Appointment" & "Book via WhatsApp".
    - Direct Google Maps embed, driving directions CTA, clinic phone, WhatsApp, and landmark details.
13. **Clinic Footer (`Footer.tsx`)**:
    - Dark green (`#17473F`) single footer with wordmark, navigation links, treatment list, address, hours, and Class-B autoclave accreditation.
14. **Mobile Sticky Action Bar (`FloatingActions.tsx`)**:
    - Mobile: `Call | WhatsApp | Book` (safe-area insets, >=48px tap targets).
    - Desktop: Floating WhatsApp pill with dismissible tooltip.

---

## 3. How to Re-Brand for a New Dental Client in Under 30 Minutes

All client-specific content and theme tokens live in ONE file: `site.config.ts`.
To adapt this sales demo for a new dentist:

### Re-branding Checklist:
1. **Clinic & Doctor Info**:
   - Open `site.config.ts`.
   - Update `clinic.name`, `clinic.tagline`, `clinic.city`, `clinic.address`, `clinic.contact.phoneRaw`, `clinic.contact.whatsappNumber`.
   - Update `doctor.name`, `doctor.formalSalutation`, `doctor.title`, `doctor.registration`, `doctor.degrees`, `doctor.shortIntro`.
2. **Photography**:
   - Replace `doctor.portraitImage` with the new dentist's portrait URL.
   - Replace `doctor.clinicInteriorImage` with the client's operatory photograph.
3. **Treatments & Fees**:
   - Adjust `services` descriptions and `startingPrice`.
   - Update `pricing.items` to match the clinic's local rate card.
4. **Colors (Optional Custom Theme)**:
   - Adjust `theme.colors` hex codes in `site.config.ts` if the client has existing branding colors.

---

## 4. Local Development & Build

### Prerequisites
- Node.js 18+ (tested on Node.js v26.13)
- npm or pnpm

### Quick Start
```bash
# Install dependencies
npm install

# Start local development server
npm run dev
# Open http://localhost:3000

# Build for production
npm run build

# Start production server
npm run start
```

---

## 5. 1-Click Vercel Deployment

This project uses standard Next.js App Router and requires **zero special configuration** or environment variables:
1. Push your repository to GitHub, GitLab, or Bitbucket.
2. In the Vercel dashboard, click **"Add New Project"** and import the repository.
3. Keep default settings:
   - Framework Preset: `Next.js`
   - Build Command: `next build`
   - Output Directory: `.next`
4. Click **"Deploy"**. The site will be live on a global CDN in under 60 seconds!

---

## 6. Regulatory & Ethical Compliance
- **Honest Demo Labeling**: Fictional demo statistics, treatment simulations, and patient stories are explicitly identified as illustrative demo content.
- **Medical Compliance**: Never fabricates false medical guarantees, unverified success percentages, or fake practitioner credentials.
