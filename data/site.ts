// Academy details used across the whole site (header, footer, contact, SEO, JSON-LD).
// Phone and WhatsApp are real (01628781842). Email is still a PLACEHOLDER: replace it with the real one.

export const site = {
  name: "Bangladesh English Academy",
  shortName: "BEA",
  tagline: "Speak Confidently. Achieve Globally.",
  description:
    "English coaching centre in Mirpur 10, Dhaka. IELTS, TOEFL, Spoken English, Grammar, Academic Writing, Kids, Business and Job Interview English courses in small batches.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  lang: "en",
  locale: "en_US",
  logo: "/images/logo.jpg", // full logo (square)
  logoMark: "/images/logo-mark.png", // bird + book only, for the header
  ogImage: "/images/og.jpg",

  // Phone in international format. WhatsApp: digits only, with country code.
  // Same number for calls and WhatsApp (given by the client).
  phone: "+8801628781842",
  phoneDisplay: "01628-781842",
  whatsapp: "8801628781842",
  whatsappDisplay: "01628-781842",
  whatsappGreeting: "Hello Bangladesh English Academy, I would like to know about your courses.",
  email: "info@bea.example", // PLACEHOLDER (".example" addresses cannot receive email)

  address: {
    street: "House 10, Road 2, Block C",
    area: "Mirpur 10",
    city: "Dhaka",
    postalCode: "1216",
    country: "BD",
    full: "House 10, Road 2, Block C, Mirpur 10, Dhaka 1216, Bangladesh",
  },
  // Approximate pin for Mirpur 10. Replace with the exact building location.
  geo: { lat: 23.8069, lng: 90.3686 },
  mapUrl: "https://www.openstreetmap.org/?mlat=23.8069&mlon=90.3686#map=17/23.8069/90.3686",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=23.8069,90.3686",

  // Days: Mo Tu We Th Fr Sa Su. Times in 24h (for search engines).
  hours: [
    { days: ["Sa", "Su", "Mo", "Tu", "We", "Th"], opens: "09:00", closes: "20:00" },
    { days: ["Fr"], opens: "15:00", closes: "20:00" },
  ],
  hoursList: [
    { label: "Saturday – Thursday", value: "9:00 AM – 8:00 PM" },
    { label: "Friday", value: "3:00 PM – 8:00 PM" },
  ],

  // Placeholder links: replace with the real pages.
  socials: {
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
    instagram: "https://www.instagram.com/",
  },

  schemaType: "EducationalOrganization",

  stats: [
    { value: 12, suffix: "+", label: "Years of teaching", icon: "calendar" },
    { value: 8000, suffix: "+", label: "Students trained", icon: "users" },
    { value: 95, suffix: "%", label: "IELTS students reached their target band", icon: "target" },
    { value: 40, suffix: "+", label: "Expert teachers", icon: "teacher" },
  ] as { value: number; suffix: string; label: string; icon: string; decimals?: number }[],

  // While forms are not connected to a backend, success messages remind visitors to also call or WhatsApp.
  // Set to false once lib/submit.ts sends data to a real backend.
  formsPreviewNote: true,

  nav: [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: "Results", href: "/results" },
    { label: "Teachers", href: "/teachers" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Book a Free Demo Class", short: "Free Demo", href: "/demo-class" },
};

export type Site = typeof site;
