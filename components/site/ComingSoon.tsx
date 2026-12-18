import { Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { ContactButtons } from "./ContactButtons";

/** "Coming soon" panel with direct WhatsApp + Call buttons. */
export function ComingSoon({ title, text, message }: { title: string; text: string; message?: string }) {
  return (
    <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-deep to-brand px-4 py-9 text-center text-white sm:rounded-[2rem] sm:px-12 sm:py-14">
      <span aria-hidden className="absolute -top-20 -right-12 h-56 w-56 rounded-full border-[10px] border-white/10" />
      <span aria-hidden className="absolute -bottom-24 -left-10 h-52 w-52 rounded-full bg-white/10" />
      <div className="relative mx-auto max-w-xl">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide uppercase sm:text-sm">
          <Sparkles className="h-4 w-4" aria-hidden />Coming soon
        </p>
        <h2 className="mt-4 font-display text-2xl leading-tight font-semibold text-balance sm:text-4xl">{title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-lg">{text}</p>
        <ContactButtons onDark message={message} className="mt-7 sm:justify-center" />
        <p className="mt-4 text-xs text-white/70 sm:text-sm">WhatsApp or call {site.phoneDisplay}</p>
      </div>
    </Reveal>
  );
}
