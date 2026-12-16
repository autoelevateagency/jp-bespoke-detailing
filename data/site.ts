export const SITE = {
  name: "JP Bespoke Detailing",
  email: "contact@jpbespokedetailing.com",
  instagram: "https://www.instagram.com/jpbespokedetailing/",
  facebook: "https://www.facebook.com/share/1NcRHH2SDw/",
  areas: ["County Durham", "North Yorkshire"] as const,
  logoSrc: "",
} as const;

export type ImageSlotKey =
  | "hero"
  | "approach"
  | "w1"
  | "w2"
  | "w3"
  | "w4"
  | "w5"
  | "mobile";

/** Set a path (e.g. "/images/hero.jpg") to fill a photo slot. */
export const IMAGE_SLOTS: Record<ImageSlotKey, string> = {
  hero: "/images/hero.jpg",
  approach: "/images/approach.jpg",
  w1: "/images/work1.jpg",
  w2: "/images/work2.jpg",
  w3: "/images/work3.jpg",
  w4: "/images/work4.jpg",
  w5: "/images/work5.jpg",
  mobile: "/images/mobile.jpg",
};
