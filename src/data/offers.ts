import offerDubai from "@/assets/offer-dubai.jpg";
import offerKigaliNairobi from "@/assets/offer-kigali-nairobi.jpg";
import offerCruisenic from "@/assets/offer-cruisenic.jpg";

export type Offer = {
  id: string;
  title: string;
  tagline: string;
  dateRange?: string;
  location?: string;
  price: string;
  priceNote?: string;
  /** Optional multi-tier pricing, e.g. Single / Couple */
  priceTiers?: { label: string; amount: string }[];
  inclusions: string[];
  urgency?: string;
  /** ISO date; renders a live countdown when set */
  countdownTo?: string;
  ctaLabel?: string;
  terms?: string;
  image?: string;
  imageAlt?: string;
  whatsappMessage: string;
};

export const WHATSAPP_NUMBER = "2348037174729";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const offers: Offer[] = [
  {
    id: "independence-day-all-white-cruisenic",
    title: "Independence Day All-White Cruisenic",
    tagline: "Relax. Connect. Make memories.",
    dateRange: "1 October 2026",
    location: "Lekki, Lagos",
    price: "₦100,000",
    priceTiers: [
      { label: "Single", amount: "₦100,000" },
      { label: "Couple", amount: "₦150,000" },
    ],
    inclusions: [
      "Boat Cruise",
      "Food & Drinks",
      "Games",
      "Good Music",
      "Networking",
      "Good Vibes",
    ],
    urgency: "Limited Slots — full payment secures your spot",
    countdownTo: "2026-10-01T00:00:00+01:00",
    ctaLabel: "Reserve Today",
    terms: "T&Cs apply.",
    image: offerCruisenic,
    imageAlt: "Guests in all-white on a sunset boat cruise in Lagos",
    whatsappMessage:
      "Hi, I'd like to reserve a spot for the Independence Day All-White Cruisenic",
  },
  {
    id: "dubai-30-day-visa",
    title: "Dubai",
    tagline: "Secure Your 30-Day Dubai Visa",
    price: "From ₦350,000",
    priceNote: "visa fee inclusive",
    inclusions: [
      "30-day Dubai tourist visa",
      "Visa fee included",
      "Document review and submission",
      "Application tracking to decision",
    ],
    terms: "T&Cs apply.",
    image: offerDubai,
    imageAlt: "Dubai skyline at golden hour",
    whatsappMessage: "Hi, I'm interested in the Dubai 30-Day Visa package.",
  },
  {
    id: "kigali-nairobi-6-nights",
    title: "Kigali & Nairobi",
    tagline: "Your View In Kigali & Nairobi",
    dateRange: "27th July – 2nd August · 6 nights",
    price: "₦2,999,000",
    priceNote: "per person sharing a room",
    inclusions: [
      "3 nights hotel + breakfast in Kigali",
      "3 nights hotel + breakfast in Nairobi",
      "Return economy flight ticket",
      "Airport pick-up and drop-off in both cities",
      "Two Rivers Mall visit including Ferris Wheel",
      "Complimentary yellow card",
      "Ziplining at Karen Hub",
      "Curated tours and more",
    ],
    terms: "T&Cs apply.",
    image: offerKigaliNairobi,
    imageAlt: "Rolling green hills of East Africa",
    whatsappMessage: "Hi, I'm interested in the Kigali & Nairobi package.",
  },
];