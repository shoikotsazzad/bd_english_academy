import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { telLink, whatsappLink } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icon";

/**
 * Two-way contact: WhatsApp chat (opens the app with a greeting) and a direct phone call (opens the dialler).
 * `onDark` switches the Call button to white for dark backgrounds.
 */
export function ContactButtons({ message, onDark = false, className = "" }: { message?: string; onDark?: boolean; className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-2.5 sm:flex sm:gap-3 sm:flex-wrap ${className}`}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg", "px-3 max-sm:min-h-11 max-sm:text-[15px] sm:px-6")}>
        <WhatsAppIcon className="h-5 w-5 shrink-0" />WhatsApp
      </a>
      <a href={telLink()} aria-label={`Call ${site.phoneDisplay}`} className={buttonClass(onDark ? "white" : "primary", "lg", "px-3 max-sm:min-h-11 max-sm:text-[15px] sm:px-6")}>
        <Phone className="h-4 w-4 shrink-0" aria-hidden />Call<span className="max-sm:hidden">&nbsp;{site.phoneDisplay}</span>
      </a>
    </div>
  );
}
