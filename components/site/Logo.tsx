import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

/** Bird mark + two-line wordmark in the logo's style (bronze "BANGLADESH", indigo "ENGLISH ACADEMY"). */
export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
      <span className={`flex items-center justify-center rounded-xl ${light ? "bg-white" : "bg-lavender"} ${compact ? "h-10 w-10" : "h-11 w-11 sm:h-12 sm:w-12"}`}>
        <Image src={site.logoMark} alt="" width={44} height={44} priority className={compact ? "h-8 w-8" : "h-9 w-9 sm:h-10 sm:w-10"} />
      </span>
      <span className="leading-none font-brand">
        <span className={`block font-extrabold tracking-[0.06em] ${light ? "text-gold" : "text-gold-ink"} ${compact ? "text-[15px]" : "text-[15px] sm:text-[17px]"}`}>BANGLADESH</span>
        <span className={`mt-1 block font-semibold tracking-[0.14em] ${light ? "text-white" : "text-brand-light"} ${compact ? "text-[9.5px]" : "text-[9.5px] sm:text-[10.5px]"}`}>
          ENGLISH ACADEMY
        </span>
      </span>
    </Link>
  );
}
