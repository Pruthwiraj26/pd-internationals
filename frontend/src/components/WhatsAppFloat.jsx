import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  const handleClick = () => {
    const textMessage = "Hello PD International ops desk, I'd like to check on shipping rates/cargo transit options.";
    const url = `https://wa.me/919112957710?text=${encodeURIComponent(textMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 bg-green-600 hover:bg-green-500 text-white rounded-full p-4 shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 animate-pulse-glow"
      aria-label="Chat on WhatsApp"
      style={{
        boxShadow: '0 4px 20px rgba(22, 163, 74, 0.4)'
      }}
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
