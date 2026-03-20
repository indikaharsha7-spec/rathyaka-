import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  const handleCall = () => {
    window.location.href = 'tel:0572231865';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/94572231865', '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      {/* Call Button */}
      <button
        onClick={handleCall}
        className="w-14 h-14 rounded-full bg-[#F27C4F] shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
        aria-label="Call Now"
      >
        <Phone className="w-6 h-6 text-white" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-1 bg-[#2B2B2B] text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Call Now
        </span>
      </button>

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="w-14 h-14 rounded-full bg-[#25D366] shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-1 bg-[#2B2B2B] text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </button>
    </div>
  );
}
