import { MessageCircle } from "lucide-react";
import { trackWhatsAppClick } from "../../lib/analytics";

export function buildWhatsAppHref(message: string, phone = import.meta.env.VITE_WHATSAPP_NUMBER || "919176371996") {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function FloatingWhatsApp() {
  const href = buildWhatsAppHref(
    "Hello MAK Consultancy Services, I would like to discuss an IT / software project."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MAK Consultancy Services on WhatsApp"
      onClick={() => trackWhatsAppClick("floating_button")}
      className="no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-3.5 py-3 sm:px-4 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition-all hover:scale-105 hover:bg-[#15803D] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
