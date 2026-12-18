import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { courses } from "@/data/courses";
import { mailLink, telLink, whatsappLink } from "@/lib/format";
import { Social, WhatsAppIcon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

const year = 2026; // static build: update or derive from the build date

/** Links not already in the phone bottom nav (Home, Courses, Free Demo, Results, Contact). */
const MOBILE_LINKS = [
  { label: "About", href: "/about" },
  { label: "Teachers", href: "/teachers" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

function Socials({ size }: { size: string }) {
  return (
    <>
      {(Object.keys(site.socials) as (keyof typeof site.socials)[]).map((k) => (
        <a key={k} href={site.socials[k]} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on ${k}`}
          className={`flex items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-night ${size}`}>
          <Social name={k} />
        </a>
      ))}
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-night text-white/80">
      {/* Phones and small tablets: compact footer */}
      <div className="px-4 pt-6 pb-3 md:hidden">
        <div className="flex items-center justify-between gap-3">
          <Logo light compact />
          <div className="flex gap-1.5"><Socials size="h-10 w-10" /></div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold text-white">
          <a href={telLink()} className="flex min-h-10 items-center justify-center gap-2 rounded-full bg-white/10"><Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />{site.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center justify-center gap-2 rounded-full bg-white/10"><WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" />WhatsApp</a>
        </div>
        <p className="mt-3 flex gap-2 text-xs leading-snug text-white/70"><MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />{site.address.full}</p>
        <nav aria-label="Footer" className="mt-2">
          <ul className="flex flex-wrap gap-x-4 text-xs font-medium">
            {MOBILE_LINKS.map((n) => <li key={n.href}><Link href={n.href} className="inline-flex min-h-10 items-center hover:text-white">{n.label}</Link></li>)}
          </ul>
        </nav>
        <p className="border-t border-white/10 pt-3 text-[11px] text-white/55">© {year} {site.name}</p>
      </div>

      {/* Tablet landscape and desktop: full 4-column footer */}
      <div className="mx-auto hidden max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:px-8">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{site.tagline} English coaching for students, families and professionals in Mirpur 10, Dhaka.</p>
          <div className="mt-5 flex gap-2"><Socials size="h-11 w-11" /></div>
        </div>
        <nav aria-label="Courses">
          <h2 className="text-sm font-semibold tracking-wider text-gold uppercase">Courses <span className="tracking-normal text-white/60 normal-case">(coming soon)</span></h2>
          <ul className="mt-4 space-y-1 text-sm">
            {courses.map((c) => (
              <li key={c.slug}><Link href="/courses" className="inline-flex min-h-10 items-center hover:text-white">{c.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Quick links">
          <h2 className="text-sm font-semibold tracking-wider text-gold uppercase">Quick links</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {[...site.nav.slice(1), { label: "Free Demo Class", href: "/demo-class" }].map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-flex min-h-10 items-center hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold tracking-wider text-gold uppercase">Contact us</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden /><span>{site.address.full}</span></li>
            <li><a href={telLink()} className="flex min-h-10 items-center gap-3 hover:text-white"><Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />{site.phoneDisplay}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center gap-3 hover:text-white"><WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" />WhatsApp {site.whatsappDisplay}</a></li>
            <li><a href={mailLink()} className="flex min-h-10 items-center gap-3 hover:text-white"><Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />{site.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>{site.hoursList.map((h) => <span key={h.label} className="block">{h.label}: {h.value}</span>)}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="hidden border-t border-white/10 md:block">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="inline-flex min-h-10 items-center hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="inline-flex min-h-10 items-center hover:text-white">Terms of Use</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
