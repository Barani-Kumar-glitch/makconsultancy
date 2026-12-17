import { MessageCircle, Phone } from "lucide-react";
import { DEFAULT_SITE_SETTINGS } from "../../data/fallbackData";
import { trackWhatsAppClick } from "../../lib/analytics";

export function buildWhatsAppHref(message: string, phone = import.meta.env.VITE_WHATSAPP_NUMBER || "919176371996") {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const FLOATING_BUTTON_SIZE_CLASS =
  "w-[200px] sm:w-[216px] h-8 sm:h-9 px-3 text-[11px] sm:text-xs font-semibold rounded-full inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-all hover:scale-[1.03]";

export function FloatingWhatsApp() {
  const href = buildWhatsAppHref(
    "Hello MAK Consultancy Services, I would like to discuss an IT / software project."
  );
  const telHref = `tel:${DEFAULT_SITE_SETTINGS.phone.replace(/\s+/g, "")}`;

  return (
    <div className="no-print fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-1.5">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MAK Consultancy Services on WhatsApp"
        onClick={() => trackWhatsAppClick("floating_button")}
        className={`${FLOATING_BUTTON_SIZE_CLASS} bg-[#16A34A] text-white shadow-md shadow-emerald-900/20 hover:bg-[#15803D] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400`}
      >
        <MessageCircle className="h-3.5 w-3.5 shrink-0" />
        <span>Chat with Us</span>
      </a>

      <a
        href={telHref}
        aria-label={`Contact Us at ${DEFAULT_SITE_SETTINGS.phone}`}
        className={`${FLOATING_BUTTON_SIZE_CLASS} bg-gold-metallic font-bold text-[#111827] shadow-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]`}
      >
        <Phone className="h-3.5 w-3.5 shrink-0" />
        <span>Contact Us &middot; {DEFAULT_SITE_SETTINGS.phone}</span>
      </a>
    </div>
  );
}
