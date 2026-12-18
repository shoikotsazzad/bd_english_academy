import { whatsappLink } from "@/lib/format";
import { WhatsAppIcon } from "@/components/ui/Icon";

/** Floating WhatsApp button. Sits above the bottom nav on phones. */
export function FloatingWhatsApp() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="fixed right-3 bottom-[5.25rem] z-30 flex h-12 w-12 sm:right-4 sm:bottom-24 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#1f8f4d] text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#187a40] md:right-6 md:bottom-6">
      <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
