export type Locale = "fr" | "en" | "it" | "ar" | "ru" | "zh";

export const RTL_LOCALES: Locale[] = ["ar"];

export const LOCALE_NAMES: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  it: "Italiano",
  ar: "العربية",
  ru: "Русский",
  zh: "中文",
};

export const LOCALE_FLAGS: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  it: "IT",
  ar: "AR",
  ru: "RU",
  zh: "ZH",
};

export interface Translations {
  topBar: {
    booking: string;
    spa: string;
    rating: string;
    events: string;
  };
  nav: {
    home: string;
    services: string;
    spa: string;
    privateSpa: string;
    vipHotels: string;
    events: string;
    gallery: string;
    blog: string;
    faq: string;
    contact: string;
    giftCard: string;
    bookNow: string;
  };
  hero: {
    title: string;
    subtitle: string;
    tagline: string;
    cta: string;
    description: string;
  };
  about: {
    label: string;
    title: string;
    description: string;
    location: string;
    facilities: string;
    benefits: string[];
  };
  services: {
    label: string;
    title: string;
    subtitle: string;
    discover: string;
    bookNow: string;
    benefits: string;
    treatments: string;
    relatedServices: string;
    allServices: string;
    faqTitle: string;
    massages: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    facials: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    hair: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    nails: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    beauty: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    drainage: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    lashes: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    semipermanent: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    bodyTreatments: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    tanning: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    extensions: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    botoxHair: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    hairSpa: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
    keratinStraightening: {
      title: string;
      subtitle: string;
      description: string;
      benefits: string[];
      treatments: string[];
      faq: Array<{ q: string; a: string }>;
    };
  };
  spa: {
    title: string;
    subtitle: string;
    label: string;
    heading: string;
    description: string;
    sauna: { title: string; description: string };
    jacuzzi: { title: string; description: string };
    hammam: { title: string; description: string };
    shower: { title: string; description: string };
  };
  privateSpa: {
    title: string;
    subtitle: string;
    label: string;
    heading: string;
    description: string;
    occasions: {
      couples: { title: string; description: string };
      vip: { title: string; description: string };
      relaxation: { title: string; description: string };
      special: { title: string; description: string };
    };
    cta: string;
  };
  vipHotels: {
    title: string;
    subtitle: string;
    label: string;
    heading: string;
    description: string;
    description2: string;
    features: {
      priority: { title: string; description: string };
      international: { title: string; description: string };
      flexible: { title: string; description: string };
      bespoke: { title: string; description: string };
    };
  };
  events: {
    title: string;
    subtitle: string;
    label: string;
    heading: string;
    description: string;
    filmFestival: { title: string; period: string; description: string };
    mipim: { title: string; period: string; description: string };
    cannesLions: { title: string; period: string; description: string };
    mipcom: { title: string; period: string; description: string };
    midem: { title: string; period: string; description: string };
    iltm: { title: string; period: string; description: string };
    villaYacht: { title: string; description: string };
    cta: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    categories: {
      all: string;
      institute: string;
      spa: string;
      treatments: string;
      ambiance: string;
    };
  };
  blog: {
    title: string;
    subtitle: string;
    readMore: string;
    categories: {
      all: string;
      beauty: string;
      wellness: string;
      cannes: string;
      events: string;
      tips: string;
    };
  };
  blogPosts: Array<{
    title: string;
    excerpt: string;
    content: string[];
    readTime: string;
  }>;
  faq: {
    title: string;
    subtitle: string;
    categories: {
      all: string;
      general: string;
      services: string;
      spa: string;
      booking: string;
      location: string;
    };
    items: Array<{ question: string; answer: string; category: string }>;
    stillHaveQuestions: string;
    stillHaveQuestionsDesc: string;
  };
  contact: {
    title: string;
    subtitle: string;
    label: string;
    heading: string;
    address: string;
    location: string;
    hours: string;
    phone: string;
    sunday: string;
    lowSeason: string;
    highSeason: string;
    lowSeasonLabel: string;
    highSeasonLabel: string;
    seasonNote: string;
    formTitle: string;
    formName: string;
    formEmail: string;
    formPhone: string;
    formSubject: string;
    formMessage: string;
    formSend: string;
    formSuccess: string;
    formError: string;
    formSubjects: {
      general: string;
      booking: string;
      spa: string;
      events: string;
      vip: string;
    };
  };
  reviews: {
    title: string;
    subtitle: string;
    basedOn: string;
    reviews: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    contactInfo: string;
    reservation: string;
    rights: string;
    tagline: string;
    sunday: string;
  };
  aiSummary: {
    label: string;
    title: string;
    intro: string;
    services: string;
    spa: string;
    international: string;
    events: string;
    hours: string;
    phone: string;
    address: string;
    booking: string;
  };
  aboutCannes: {
    heroTitle: string;
    heroSubtitle: string;
    metaDescription: string;
    croisette: { label: string; title: string; p1: string; p2: string; cta: string };
    rueAntibes: { label: string; title: string; p1: string; p2: string; cta: string };
    palais: { label: string; title: string; p1: string; p2: string; cta: string; linkText: string };
    iles: { label: string; title: string; p1: string; p2: string; cta: string; linkText: string };
    vieuxPort: { label: string; title: string; p1: string; p2: string; cta: string; linkText: string };
    lifestyle: { label: string; title: string; p1: string; p2: string; cta: string; linkText: string };
    ctaSection: { title: string; description: string };
  };
  giftCard: {
    title: string;
    subtitle: string;
    description: string;
    bannerTitle: string;
    bannerDescription: string;
    bannerCta: string;
  };
  common: {
    learnMore: string;
    discover: string;
    bookAppointment: string;
    readMore: string;
    viewAll: string;
    back: string;
    loading: string;
    notFound: string;
    returnHome: string;
    phone: string;
  };
}
