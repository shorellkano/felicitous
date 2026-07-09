import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/2348037174729"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Felicitous on WhatsApp"
      className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:scale-105 transition-transform"
    >
      <MessageCircle size={26} strokeWidth={1.8} className="fill-white/0" />
    </a>
  );
}