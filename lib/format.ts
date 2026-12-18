import { site } from "@/data/site";

export const fee = (n: number) => `৳${n.toLocaleString("en-US")}`;

/** "2027-01-16" → "16 Jan 2027" (parsed as a local date, no timezone shift). */
export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", opts);
}

export const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export const telLink = (phone: string = site.phone) => `tel:${phone}`;
export const whatsappLink = (text: string = site.whatsappGreeting) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const mailLink = () => `mailto:${site.email}`;

export const seatsTone = (left: number, total: number) => (left <= 3 ? "low" : left / total <= 0.5 ? "mid" : "high");
