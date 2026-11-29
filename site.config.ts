/**
 * site.config.ts
 *
 * THE SINGLE SOURCE OF TRUTH FOR CLIENT BRANDING & CONTENT.
 * "Modern Premium Indian Dental Practice" — Marigold Dental Studio
 * Changing this file alone re-brands the entire website in under 30 minutes.
 */

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  startingPrice: string;
  duration: string;
  image: string;
  imageAlt: string;
}

export interface SmileCase {
  id: string;
  title: string;
  tag: string;
  patientProfile: string;
  treatment: string;
  duration: string;
  sittings: string;
  notes: string;
  beforeImage: string;
  afterImage: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  subtitle: string;
  duration: string;
  summary: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  roleOrLocation: string;
  treatment: string;
  rating: number;
  date: string;
  quote: string;
  isDemoSample: boolean;
}

export interface PricingItem {
  procedure: string;
  startingPrice: string;
  description: string;
  includes: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const siteConfig = {
  // 1. BRAND & CLINIC IDENTITY
  clinic: {
    name: "Marigold Dental Studio",
    tagline: "Dental care that puts you at ease.",
    subTagline: "Thoughtful treatment, honest guidance, and personalised dental care designed around your comfort.",
    shortDescription: "A boutique private dental studio in Bodakdev, Ahmedabad. Personalised dental care, clear communication, and gentle treatments led by Dr. Ananya Mehta.",
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    address: {
      line1: "Suite 302, The Marigold Pavilion",
      line2: "Near Rajpath Club, SG Highway, Bodakdev",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "380054",
      landmark: "Adjacent to Rajpath Club North Gate",
      full: "Suite 302, The Marigold Pavilion, Near Rajpath Club, SG Highway, Bodakdev, Ahmedabad, Gujarat 380054",
    },
    contact: {
      phoneDisplay: "+91 98250 44120",
      phoneRaw: "+919825044120",
      whatsappDisplay: "+91 98250 44120",
      whatsappNumber: "919825044120",
      emergencyPhone: "+91 98250 44121",
      email: "care@marigolddental.in",
    },
    hours: {
      weekdays: "Monday – Saturday: 10:00 AM – 8:00 PM",
      sunday: "Sunday: Closed (Emergency appointments on-call)",
      lunchBreak: "1:30 PM – 3:30 PM (Facility sterilization cycle)",
      walkInPolicy: "Dedicated emergency slots reserved daily between 11:30 AM & 4:30 PM",
    },
    topInfoStrip: {
      cityState: "Ahmedabad, Gujarat",
      timings: "Mon–Sat 10:00 AM – 8:00 PM",
      phone: "+91 98250 44120",
      emergencyNotice: "Emergency slots attended promptly",
    },
    links: {
      googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14686.790479183492!2d72.5028441!3d23.0348784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8354c0e447b9%3A0xb3e64883fc27b4f7!2sBodakdev%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
      googleMapsDirections: "https://maps.google.com/?q=Bodakdev+Ahmedabad+Gujarat",
      instagram: "https://instagram.com/marigolddentalstudio",
      practo: "https://practo.com",
    },
    reputation: {
      googleRating: "4.9",
      googleReviewCount: "348",
      experienceYears: "12+",
      smilesTreated: "8,000+",
      sterilizationStandard: "Class-B Autoclave Protocol (EN 13060)",
    },
  },

  // 2. LEAD DOCTOR
  doctor: {
    name: "Dr. Ananya Mehta",
    formalSalutation: "Dr. Ananya Mehta, BDS, MDS",
    title: "Prosthodontist & Implantologist",
    registration: "Gujarat State Dental Council (GSDC) Reg. #A-14289",
    degrees: [
      { degree: "BDS", institution: "Govt. Dental College & Hospital, Ahmedabad", year: "2008" },
      { degree: "MDS (Prosthodontics & Crown-Bridge)", institution: "Manipal College of Dental Sciences", year: "2012" },
      { degree: "Fellowship (FICOI)", institution: "International Congress of Oral Implantologists (USA)", year: "2016" },
      { degree: "Certified Digital Smile Design (DSD)", institution: "DSD European Residency, Madrid", year: "2019" },
    ],
    experienceSummary: "12+ years of clinical dentistry in Ahmedabad focusing on precision restorative, implant, and microscopic treatments.",
    portraitImage: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=80",
    portraitAlt: "Dr. Ananya Mehta, Chief Prosthodontist & Implantologist at Marigold Dental Studio",
    clinicInteriorImage: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80",
    clinicInteriorAlt: "Modern, hygienic consultation operatory at Marigold Dental Studio Ahmedabad",
    shortIntro: "Dr. Ananya Mehta believes that dentistry is at its finest when it is calm, transparent, and respectful of natural teeth. Over the past 12 years, she has helped thousands of patients in Ahmedabad overcome dental anxiety through unhurried listening and painless local anesthesia.",
    philosophyBullets: [
      "Every treatment plan is explained in plain language with 3D intraoral scans before any procedure begins.",
      "We practice minimally invasive dentistry, preserving healthy natural tooth enamel wherever possible.",
      "Appointments are strictly scheduled one patient at a time—no crowded waiting queues or hurried consults.",
    ],
    signatureName: "Dr. Ananya Mehta",
  },

  // 3. COLOR PALETTE & DESIGN TOKENS
  theme: {
    colors: {
      primaryGreen: "#17473F",
      darkInk: "#202B28",
      warmWhite: "#FAFAF7",
      pureSurface: "#FFFFFF",
      paleSage: "#EFF4F0",
      softNeutral: "#F2F0EB",
      mutedClay: "#C77A57",
      borderColor: "#E5E8E3",
    },
  },

  // 4. NAVIGATION LINKS
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "Treatments", href: "#treatments" },
    { label: "Doctor", href: "#doctor" },
    { label: "Patient Guide", href: "#guide" },
    { label: "Contact", href: "#book" },
  ],

  // 5. HERO TRUST PILLARS
  trustRow: [
    { label: "Doctor-Led Care", sub: "Personalised consultations" },
    { label: "Custom Plans", sub: "Tailored to your needs" },
    { label: "Clear Guidance", sub: "Transparent cost explanations" },
    { label: "Easy Booking", sub: "Convenient appointment requests" },
  ],

  // 6. SECTION 03 — PATIENT PROBLEM SELECTOR (6 Options)
  patientProblems: [
    { id: "tooth-pain", label: "Tooth Pain", description: "Relief for sharp aches, sensitivity, or dental emergencies", targetService: "Root Canal Treatment" },
    { id: "missing-teeth", label: "Missing Teeth", description: "Swiss titanium implants and natural-looking ceramic bridges", targetService: "Dental Implants" },
    { id: "crooked-teeth", label: "Crooked Teeth", description: "Discreet clear aligners and modern orthodontic options", targetService: "Clear Aligners & Braces" },
    { id: "smile-concerns", label: "Smile Concerns", description: "Porcelain veneers, gap closures, and aesthetic smile design", targetService: "Smile Design & Veneers" },
    { id: "teeth-cleaning", label: "Teeth Cleaning", description: "Ultrasonic tartar removal and enamel-safe active stain removal", targetService: "Teeth Cleaning & Whitening" },
    { id: "routine-checkup", label: "Routine Check-up", description: "Gentle preventative checkup, oral screening, and 3D scan", targetService: "Preventive & Family Dentistry" },
  ],

  // 7. SECTION 04 — TREATMENTS (01 - 06)
  services: [
    {
      id: "implants",
      number: "01",
      title: "Dental Implants",
      category: "Restorative Care",
      tagline: "Swiss and German titanium root replacements designed to look, chew, and feel like natural teeth.",
      description: "From single tooth replacement to full-arch restorations. We utilize digital 3D surgical planning for millimeter precision and gentle healing. Includes official manufacturer warranty passport.",
      startingPrice: "From ₹32,000",
      duration: "45–60 min surgical placement",
      image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Clean dental surgical suite at Marigold Dental Studio",
    },
    {
      id: "root-canal",
      number: "02",
      title: "Root Canal Treatment",
      category: "Endodontics",
      tagline: "Microscope-assisted nerve treatment designed to relieve pain and save teeth without repeat visits.",
      description: "Using rotary titanium instruments and computer-regulated local anesthesia, over 90% of our root canal procedures are completed smoothly in a single 60-minute appointment.",
      startingPrice: "From ₹6,500",
      duration: "50–60 min single sitting",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Calm consultation and diagnostic setting for root canal treatment",
    },
    {
      id: "smile-design",
      number: "03",
      title: "Smile Design & Veneers",
      category: "Aesthetic Dentistry",
      tagline: "Custom hand-crafted ceramic and ultra-thin porcelain veneers to correct gaps, chips, and proportions.",
      description: "We preserve your healthy natural enamel with contact-lens-thin porcelain facings. Tailored to your facial features and skin tone for an authentic, harmonious smile.",
      startingPrice: "From ₹14,000 / tooth",
      duration: "2–3 visits over 10 days",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Natural confident smile restoration",
    },
    {
      id: "aligners",
      number: "04",
      title: "Clear Aligners & Braces",
      category: "Orthodontics",
      tagline: "Discreet orthodontic correction mapped entirely through digital 3D scans.",
      description: "Straighten crowded or spaced teeth with comfortable, removable clear aligners. We show you a digital 3D preview of your tooth movement before you begin.",
      startingPrice: "From ₹65,000",
      duration: "6–12 months average",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Digital intraoral scanner capturing 3D model for clear aligners",
    },
    {
      id: "whitening",
      number: "05",
      title: "Teeth Cleaning & Whitening",
      category: "Preventive Care",
      tagline: "Gentle ultrasonic cleaning and enamel-safe active oxygen brightening.",
      description: "Our in-clinic whitening treatment utilizes pH-neutral desensitizers to lift tea, coffee, and tobacco stains safely by 4 to 7 shades without sharp sensitivity.",
      startingPrice: "From ₹9,000",
      duration: "45 min in-clinic",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Bright, healthy smile after enamel-safe teeth cleaning",
    },
    {
      id: "family",
      number: "06",
      title: "Preventive & Family Dentistry",
      category: "Family Dentistry",
      tagline: "Fear-free appointments for children, cavity screening, and protective fluoride therapy.",
      description: "We introduce young patients to dentistry with patience and curiosity. For adults, regular hygiene maintenance keeps your gums healthy and prevents costly future procedures.",
      startingPrice: "From ₹2,500",
      duration: "30–45 min appointment",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Warm and reassuring atmosphere for children and family dental visits",
    },
  ],

  // 8. SECTION 06 — PATIENT EXPERIENCE (4 Steps)
  journeySteps: [
    {
      step: "01",
      title: "Contact the Clinic",
      subtitle: "Phone or WhatsApp",
      duration: "5 mins",
      summary: "Reach out via our simple online form, WhatsApp, or phone call. Our team helps you select a convenient consultation time.",
      details: [
        "Dedicated morning, afternoon, and evening slots available.",
        "Same-day accommodation for acute dental pain.",
        "Clinic location and parking guidance sent directly to your phone.",
      ],
    },
    {
      step: "02",
      title: "Book Your Consultation",
      subtitle: "Listen & Diagnose",
      duration: "25 mins",
      summary: "An unhurried conversation with Dr. Ananya in our private consult lounge. We listen to your concerns before performing any examination.",
      details: [
        "Zero probing until you feel completely settled and relaxed.",
        "Gentle intraoral 3D scan rendering your teeth on a 4K display.",
        "Review of your medical history and any past dental anxiety.",
      ],
    },
    {
      step: "03",
      title: "Discuss Your Treatment",
      subtitle: "Clear Blueprint",
      duration: "15 mins",
      summary: "A transparent written plan outlining treatment options, expected visits, and estimated costs with zero hidden charges.",
      details: [
        "Itemized cost breakdown with flexible 0% No-Cost EMI options.",
        "Clear explanation of why each treatment is recommended.",
        "No pressure to commence treatment on your first day.",
      ],
    },
    {
      step: "04",
      title: "Follow-up & Care",
      subtitle: "Gentle Execution",
      duration: "At your pace",
      summary: "Treatment carried out with computer-regulated painless anesthesia and post-procedure check-ins to ensure your lasting comfort.",
      details: [
        "Painless local anesthesia system eliminates traditional sting.",
        "Post-procedure WhatsApp check-in from our clinical team.",
        "Preventive recall reminders every 6 months to protect your teeth.",
      ],
    },
  ],

  // 9. SECTION 07 — SMILE GALLERY (Illustrative Demo Cases)
  smileCases: [
    {
      id: "case-diastema",
      title: "Midline Gap Closure & Enamel Reshaping",
      tag: "Smile Design",
      patientProfile: "31-year-old professional",
      treatment: "4 minimal-prep ceramic porcelain veneers (E-max)",
      duration: "8 days turnaround",
      sittings: "2 appointments",
      notes: "Closed front spacing while preserving 95% of natural virgin enamel. Color calibrated to natural tooth shade with authentic incisal translucency.",
      beforeImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      afterImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "case-implant",
      title: "Single Anterior Tooth Replacement",
      tag: "Tooth Replacement",
      patientProfile: "42-year-old executive",
      treatment: "Straumann Swiss implant with monolithic zirconia crown",
      duration: "3 months osseointegration",
      sittings: "3 visits",
      notes: "Flapless computer-guided implant placement following traumatic tooth loss. Replicates natural gum contours and chewing function.",
      beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      afterImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "case-aligners",
      title: "Lower Anterior Crowding Correction",
      tag: "Dental Restorations",
      patientProfile: "27-year-old engineer",
      treatment: "Digital clear aligner course (22 aligner stages)",
      duration: "7 months",
      sittings: "Bi-monthly 15-min checks",
      notes: "Resolved lower anterior crowding without tooth extractions, establishing smooth dental arches and effortless daily flossing.",
      beforeImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
      afterImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    },
  ],

  // 10. SECTION 07 — PATIENT TESTIMONIALS (Demo Mode Identification)
  testimonials: [
    {
      id: "review-1",
      name: "Priyal Shah",
      initials: "PS",
      roleOrLocation: "Bodakdev, Ahmedabad",
      treatment: "Ceramic Veneers",
      rating: 5,
      date: "Recent Patient",
      quote: "I hesitated for years to fix my front gap because other clinics wanted to grind down my teeth. Dr. Ananya recommended minimal-prep veneers that preserved my natural enamel. The shade matches my complexion so naturally that people only notice a healthier smile.",
      isDemoSample: true,
    },
    {
      id: "review-2",
      name: "Rohan Parikh",
      initials: "RP",
      roleOrLocation: "Satellite, Ahmedabad",
      treatment: "Single-Sitting Root Canal",
      rating: 5,
      date: "Recent Patient",
      quote: "I had severe toothache right before an overseas work trip. Dr. Mehta accommodated me in her emergency slot and completed the root canal in an hour with zero pain. The clinic atmosphere feels more like a quiet library than a dental clinic.",
      isDemoSample: true,
    },
    {
      id: "review-3",
      name: "Meera Desai",
      initials: "MD",
      roleOrLocation: "Ambawadi, Ahmedabad",
      treatment: "Swiss Dental Implant",
      rating: 5,
      date: "Recent Patient",
      quote: "Losing a lower molar made eating uncomfortable. Dr. Ananya explained the implant process with complete clarity. The procedure was gentle, and six months later the tooth feels entirely my own.",
      isDemoSample: true,
    },
  ],

  // 11. SECTION 09 — FAQS (6 Specific Questions)
  faqs: [
    {
      id: "faq-booking",
      category: "planning",
      question: "How do I book an appointment?",
      answer: "You can book directly using the online form on this page, send a message to our clinic WhatsApp (+91 98250 44120), or call our reception team. We confirm all appointment requests within 30 minutes during clinic hours and help you find a time that fits your schedule.",
    },
    {
      id: "faq-first-consult",
      category: "planning",
      question: "What happens during my first consultation?",
      answer: "Your initial 45-minute visit is unhurried and relaxed. Dr. Ananya listens to your concerns in our consultation room, followed by a gentle, low-radiation 3D intraoral scan. We project your teeth onto a screen so you see exactly what we see, followed by a written breakdown of treatment options and costs.",
    },
    {
      id: "faq-pain",
      category: "comfort",
      question: "Is dental treatment painful?",
      answer: "We treat comfort as our highest clinical priority. We use a computer-regulated local anesthesia system that introduces the numbing agent slowly and smoothly, eliminating the sharp sting of traditional injections. Treatment only commences once numbness is completely verified.",
    },
    {
      id: "faq-treatment-choice",
      category: "planning",
      question: "How do I know which treatment I need?",
      answer: "You do not need to diagnose yourself prior to your visit. During your comprehensive 3D scan and clinical evaluation, Dr. Ananya will review your oral health in detail and present you with all conservative, tooth-preserving options so you can make an informed choice.",
    },
    {
      id: "faq-charges",
      category: "payment",
      question: "What are the consultation charges?",
      answer: "Our comprehensive initial consultation and 3D digital intraoral scan fee is ₹1,000. This fee is fully adjusted against your treatment upon commencement. You will receive an itemized, written cost breakdown before any procedure begins—with zero hidden chair fees.",
    },
    {
      id: "faq-location",
      category: "planning",
      question: "Where is the clinic located?",
      answer: "Marigold Dental Studio is located at Suite 302, The Marigold Pavilion, Near Rajpath Club, SG Highway, Bodakdev, Ahmedabad. Dedicated valet parking is available on-site, and driving directions can be sent directly to your WhatsApp.",
    },
  ],

  // 12. WHATSAPP BOOKING HELPER
  createWhatsAppLink: (data: {
    patientName: string;
    phone: string;
    service: string;
    preferredDate?: string;
    preferredTime?: string;
    notes?: string;
  }) => {
    const text = `Hello Marigold Dental Studio,

I would like to request an appointment with Dr. Ananya Mehta.

• Patient Name: ${data.patientName || "Not specified"}
• Mobile Number: ${data.phone || "Not specified"}
• Dental Concern / Treatment: ${data.service || "General Consultation & 3D Scan"}
• Preferred Date: ${data.preferredDate || "Earliest available slot"}
• Preferred Time: ${data.preferredTime || "Flexible"}
${data.notes ? `• Note: ${data.notes}` : ""}

Please confirm available consultation times. Thank you.`;

    return `https://wa.me/${siteConfig.clinic.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  },

  // 13. SEO & SCHEMA METADATA
  seo: {
    title: "Marigold Dental Studio | Dr. Ananya Mehta | Bodakdev, Ahmedabad",
    metaDescription: "Patient-focused private dental studio in Bodakdev, Ahmedabad led by Dr. Ananya Mehta. Thoughtful consultations, gentle root canals, Swiss implants, and clear aligners.",
    keywords: [
      "Dentist in Ahmedabad",
      "Dental Clinic Bodakdev",
      "Dr Ananya Mehta dentist",
      "Dental Implants Ahmedabad",
      "Root Canal Ahmedabad",
      "Smile Design Ahmedabad",
      "Clear Aligners Gujarat",
    ],
    canonicalUrl: "https://marigolddental.in",
    ogImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    schemaJson: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Dentist",
          "@id": "https://marigolddental.in/#dentist",
          name: "Marigold Dental Studio",
          image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
          telephone: "+91 98250 44120",
          email: "care@marigolddental.in",
          url: "https://marigolddental.in",
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Suite 302, The Marigold Pavilion, Near Rajpath Club, SG Highway, Bodakdev",
            addressLocality: "Ahmedabad",
            addressRegion: "Gujarat",
            postalCode: "380054",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: "23.0348784",
            longitude: "72.5028441",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              opens: "10:00",
              closes: "20:00",
            },
          ],
        },
        {
          "@type": "Physician",
          "@id": "https://marigolddental.in/#doctor",
          name: "Dr. Ananya Mehta",
          jobTitle: "Prosthodontist & Implantologist",
          worksFor: {
            "@id": "https://marigolddental.in/#dentist",
          },
        },
      ],
    },
  },
};

export type SiteConfig = typeof siteConfig;
