import Image from "next/image";
import { initials } from "@/lib/format";

/** Shown on sample teachers and stories until real ones replace them. */
export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line ${className}`} title="Sample content: will be replaced with real details">
      Sample
    </span>
  );
}

const TINTS = ["bg-lavender text-brand-deep", "bg-gold-soft text-gold-ink", "bg-[#e3e8fb] text-brand-deep", "bg-[#f3e6f1] text-[#7a3d6e]"];

/** Photo if provided, otherwise coloured initials. */
export function Avatar({ name, photo, size = 64, className = "" }: { name: string; photo?: string; size?: number; className?: string }) {
  if (photo) {
    return <Image src={photo} alt={name} width={size} height={size} className={`shrink-0 rounded-full object-cover ${className}`} style={{ width: size, height: size }} />;
  }
  const tint = TINTS[name.length % TINTS.length];
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold ${tint} ${className}`} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {initials(name)}
    </span>
  );
}

export function SeatsPill({ left, total }: { left: number; total: number }) {
  const low = left <= 3;
  const full = left <= 0;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${full ? "bg-line text-muted" : low ? "bg-[#fdecea] text-danger" : "bg-gold-soft text-gold-ink"}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${full ? "bg-muted" : low ? "bg-danger" : "bg-gold"}`} />
      {full ? "Batch full" : `${left} of ${total} seats left`}
    </span>
  );
}
