import { MessageCircle, Phone } from "lucide-react";

const WhatsAppButton = () => (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-center">
    <a
      href="https://wa.me/919035820966"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl transition-transform hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
    <a
      href="tel:+919035820966"
      className="bg-accent hover:bg-accent/90 text-accent-foreground p-4 rounded-full shadow-xl transition-transform hover:scale-110 animate-pulse"
      aria-label="Call Now"
    >
      <Phone className="h-6 w-6" />
    </a>
  </div>
);

export default WhatsAppButton;
