export type Locale = "en" | "ur";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    homeAria: string;
    brandWordmark: string;
    brandAccent: string;
    brandSuffix: string;
    menu: string;
    home: string;
    services: string;
    work: string;
    approach: string;
    contact: string;
    cta: string;
  };
  hero: {
    title: string;
    titleAccent: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
    photoNote: string;
    photoAria: string;
  };
  services: {
    label: string;
    title: string;
    enquire: string;
    priceNote: string;
    items: Array<{
      id: string;
      title: string;
      body: string;
      price: string;
      includes: string[];
      serviceValue: string;
    }>;
  };
  approach: {
    label: string;
    title: string;
    body: string;
    photoNote: string;
    photoAria: string;
    points: Array<{ title: string; body: string }>;
  };
  work: {
    label: string;
    title: string;
    instagramCta: string;
    items: Array<{
      slot: "w1" | "w2" | "w3" | "w4" | "w5";
      className: string;
      photoNote: string;
      photoAria: string;
    }>;
  };
  mobile: {
    label: string;
    title: string;
    body: string;
    photoNote: string;
    photoAria: string;
  };
  contact: {
    label: string;
    title: string;
    body: string;
    emailCta: string;
    instagramCta: string;
  };
  footer: {
    tagline: string;
    explore: string;
    contact: string;
    services: string;
    work: string;
    approach: string;
    instagram: string;
    facebook: string;
    copyright: string;
    cta: string;
  };
};
