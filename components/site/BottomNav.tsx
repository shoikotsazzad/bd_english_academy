"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, GraduationCap, House, MessageCircle, Trophy } from "lucide-react";
import { isActive } from "./Header";

const ITEMS = [
  { label: "Home", href: "/", Icon: House },
  { label: "Courses", href: "/courses", Icon: GraduationCap },
  { label: "Free Demo", href: "/demo-class", Icon: CalendarCheck, main: true },
  { label: "Results", href: "/results", Icon: Trophy },
  { label: "Contact", href: "/contact", Icon: MessageCircle },
];

/** App-style bottom navigation on phones. */
export function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="Quick" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="grid h-[4.5rem] grid-cols-5">
        {ITEMS.map(({ label, href, Icon, main }) => {
          const active = isActive(path, href);
          return (
            <li key={href} className="flex">
              <Link href={href} aria-current={active ? "page" : undefined} className="flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold">
                {main ? (
                  <span className={`-mt-6 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg ring-4 ring-white ${active ? "bg-brand-deep text-white shadow-brand/30" : "bg-brand text-white shadow-brand/30"}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                ) : (
                  <span className={`flex h-8 w-12 items-center justify-center rounded-full transition ${active ? "bg-lavender text-brand-deep" : "text-muted"}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                )}
                <span className={active ? "text-brand-deep" : "text-muted"}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
