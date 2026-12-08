import { WHATSAPP_NUMBER } from '../data/travelData';

export function FloatingWhatsApp() {
  return (
    <a
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-secondary-container text-primary font-label-lg text-label-lg font-bold shadow-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all"
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20OM%20TOUR%20AND%20TRAVELS,%20I%20would%20like%20to%20book%20a%20cab.`}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span className="material-symbols-outlined text-xl">chat</span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
