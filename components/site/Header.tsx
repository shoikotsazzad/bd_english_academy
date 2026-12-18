"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { site } from "@/data/site";
import { telLink, mailLink, whatsappLink } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";
import { Social, WhatsAppIcon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  // Close the menu when the route changes.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) { setLastPath(path); setOpen(false); }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const btn = openRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); btn?.focus(); };
  }, [open]);

  return (
    <>
      {/* Top info bar (desktop) */}
      <div className="hidden bg-night text-xs text-white/85 lg:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-6 px-8">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-gold" aria-hidden />{site.address.street}, {site.address.area}, {site.address.city}</span>
            <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-gold" aria-hidden />Sat–Thu 9 AM–8 PM · Fri 3–8 PM</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={telLink()} className="flex items-center gap-2 hover:text-white"><Phone className="h-3.5 w-3.5 text-gold" aria-hidden />{site.phoneDisplay}</a>
            <a href={mailLink()} className="flex items-center gap-2 hover:text-white"><Mail className="h-3.5 w-3.5 text-gold" aria-hidden />{site.email}</a>
            <span className="flex items-center gap-1">
              {(Object.keys(site.socials) as (keyof typeof site.socials)[]).map((k) => (
                <a key={k} href={site.socials[k]} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on ${k}`} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10">
                  <Social name={k} className="h-3.5 w-3.5" />
                </a>
              ))}
            </span>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? "border-line shadow-[0_6px_24px_-12px_rgba(27,31,59,0.25)]" : "border-transparent"}`}>
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((n) => {
                const active = isActive(path, n.href);
                return (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={active ? "page" : undefined}
                      className={`relative flex min-h-11 items-center rounded-full px-3.5 text-sm font-semibold transition ${active ? "text-brand-deep" : "text-ink/75 hover:text-brand-deep"}`}>
                      {n.label}
                      {active && <span aria-hidden className="absolute inset-x-3.5 bottom-1.5 h-0.5 rounded-full bg-gold" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link href={site.cta.href} className={buttonClass("primary", "md", "max-sm:hidden")}>{site.cta.label}</Link>
            <a href={telLink()} aria-label={`Call ${site.phoneDisplay}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-lavender-50 text-brand-deep ring-1 ring-line lg:hidden">
              <Phone className="h-5 w-5" aria-hidden />
            </a>
            <button ref={openRef} type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white lg:hidden">
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex animate-fade-in flex-col overflow-y-auto bg-white lg:hidden">
          <div className="flex h-14 items-center justify-between px-4 sm:h-20 sm:px-6">
            <Logo />
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-lavender-50 text-brand-deep ring-1 ring-line">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="px-4 sm:px-6">
            <ul className="divide-y divide-line">
              {site.nav.map((n, i) => {
                const active = isActive(path, n.href);
                return (
                  <li key={n.href} className="animate-slide-up" style={{ animationDelay: `${i * 35}ms` }}>
                    <Link href={n.href} aria-current={active ? "page" : undefined} className={`flex min-h-12 items-center justify-between font-display text-xl font-semibold sm:min-h-14 sm:text-2xl ${active ? "text-brand" : "text-ink"}`}>
                      {n.label}
                      <ArrowRight className={`h-5 w-5 ${active ? "text-gold" : "text-line"}`} aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-auto space-y-3 bg-lavender-50 p-4 sm:p-6">
            <Link href={site.cta.href} className={buttonClass("primary", "lg", "w-full")}>{site.cta.label}</Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={telLink()} className={buttonClass("outline", "lg")}><Phone className="h-4 w-4" aria-hidden />Call</a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "lg")}><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
            </div>
            <p className="pt-1 text-center text-xs text-muted">{site.address.full}</p>
          </div>
        </div>
      )}
    </>
  );
}
