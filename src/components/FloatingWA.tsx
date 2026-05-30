import { useState, useEffect, FormEvent } from "react";
import { MessageCircle, Send, X, ShieldCheck } from "lucide-react";
import { Company } from "../types";

interface FloatingWAProps {
  company: Company;
}

export default function FloatingWA({ company }: FloatingWAProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    // Show tooltips briefly after 3 seconds to guide conversions
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleRedirect = (customText?: string) => {
    const textToSend = customText || "Halo PT. Darmawan Multi Corp, saya berkunjung ke website Anda dan ingin bertanya mengenai solusi sistem IT kustom untuk bisnis saya.";
    const url = `https://wa.me/62${company.whatsapp.substring(1)}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (chatInput.trim()) {
      handleRedirect(`Halo PT. Darmawan Multi Corp, nama saya pengunjung Web. Saya ingin berkonsultasi mengenai: ${chatInput}`);
      setChatInput("");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-55 flex flex-col items-end">
      
      {/* Mini Conversational Box Widget */}
      {isOpen && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-850 w-80 mb-4 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Box Header */}
          <div className="bg-teal-600 p-4 text-white relative">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-white/80 hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-base relative">
                DMC
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-slate-900 rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm">Konsultasi Darmawan Corp</h4>
                <p className="text-[10px] text-teal-100">Biasanya membalas dalam kurang dari 10 menit</p>
              </div>
            </div>
          </div>

          {/* Box Body / Chat simulator */}
          <div className="p-4 space-y-3 max-h-48 overflow-y-auto bg-slate-50 dark:bg-slate-950">
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-xs text-xs text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-emerald-500 block mb-0.5">Admin PT. Darmawan Corp</span>
              Selamat datang! Kami adalah tim IT Consultant berpengalaman di Semarang. Apa ada kebutuhan pembuatan ERP, CRM, HRIS, atau sistem rumah sakit yang bisa kami bantu?
            </div>
            
            <div className="flex items-center gap-1.5 justify-center text-[10px] text-slate-400 font-mono">
              <ShieldCheck size={11} className="text-teal-500" />
              <span>Koneksi WhatsApp Terenkripsi Aman</span>
            </div>
          </div>

          {/* Quick options selector */}
          <div className="p-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-2 gap-1.5">
            {[
              "Tanya Harga ERP",
              "Request Demo HRIS",
              "Sistem Rumah Sakit",
              "Custom Apps"
            ].map((option, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleRedirect(`Halo PT. Darmawan Multi Corp, saya tertarik dengan "${option}" yang ditampilkan di landing page. Bolehkah meminta proposal penawaran harga?`)}
                className="text-[10px] bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-slate-700 hover:text-teal-600 dark:hover:text-teal-400 py-1.5 px-2 rounded-lg text-left font-medium transition-all text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {option}
              </button>
            ))}
          </div>

          {/* Form write input */}
          <form onSubmit={handleFormSubmit} className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder="Tulis pesan cepat..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 text-xs border border-slate-200 dark:border-slate-750 bg-white dark:bg-slate-950 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-teal-500"
            />
            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-600 p-2 text-white rounded-xl transition-colors cursor-pointer"
            >
              <Send size={14} />
            </button>
          </form>

        </div>
      )}

      {/* Conversion Guidance Badge / Auto Alert */}
      {showTooltip && !isOpen && (
        <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs py-2 px-3.5 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 mb-3 mr-1 flex items-center gap-3 animate-bounce relative max-w-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Konsultasi IT GRATIS & Demo Sistem!</span>
          <button 
            className="text-slate-400 hover:text-slate-600 cursor-pointer font-bold text-xs" 
            onClick={() => setShowTooltip(false)}
          >
            &times;
          </button>
        </div>
      )}

      {/* Main Pulse Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all relative cursor-pointer"
        aria-label="Contact Admin of PT. Darmawan Multi Corp on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <span className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-35 -z-10"></span>
        <MessageCircle size={30} className="fill-white" />
      </button>

    </div>
  );
}
