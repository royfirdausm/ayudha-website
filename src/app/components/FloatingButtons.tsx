import { Link } from "react-router";
import { MessageCircle, Bot } from "lucide-react";

export function FloatingButtons() {
  const whatsappNumber = "6287786336999";
  const whatsappMessage = encodeURIComponent("Halo Ayudha Event, saya ingin bertanya tentang layanan Anda.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Ayudha AI Button */}
      <Link
        to="/ayudha-ai"
        className="group relative flex items-center gap-3 bg-gradient-to-br from-[#DC2626] to-[#F87171] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
      >
        <Bot className="w-6 h-6" />
        <span className="hidden group-hover:inline-block text-sm font-medium whitespace-nowrap">
          Ayudha AI
        </span>
      </Link>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden group-hover:inline-block text-sm font-medium whitespace-nowrap">
          Hubungi Kami
        </span>
      </a>
    </div>
  );
}
