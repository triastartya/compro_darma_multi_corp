import { X, Check, Laptop, Sparkles, MessageSquare, ExternalLink } from "lucide-react";
import { Portfolio, Company } from "../types";
import DashboardMockup from "./DashboardMockup";

interface PortfolioModalProps {
  portfolio: Portfolio | null;
  onClose: () => void;
  company: Company;
}

export default function PortfolioModal({ portfolio, onClose, company }: PortfolioModalProps) {
  if (!portfolio) return null;

  // Render Category Badge Color Theme
  let categoryColor = "bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20";
  if (portfolio.kategori === "Healthcare System") {
    categoryColor = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20";
  } else if (portfolio.kategori === "Commerce System") {
    categoryColor = "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20";
  } else if (portfolio.kategori === "Operational System") {
    categoryColor = "bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/30";
  }

  const handleDemoRequest = () => {
    const text = `Halo PT. Darmawan Multi Corp, saya tertarik untuk melihat Live Demo & Proposal penawaran untuk sistem: ${portfolio.name}. Apakah bisa dijadwalkan presentasi singkat?`;
    const url = `https://wa.me/62${company.whatsapp.substring(1)}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Dark backdrop overlay */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 animate-in zoom-in-95 duration-200">
        
        {/* Absolute Close */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-amber-400 dark:text-slate-400 transition-colors z-20 cursor-pointer"
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        <div className="p-6 md:p-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Hand: Text contents */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badge & Category */}
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full font-bold ${categoryColor}`}>
                  {portfolio.kategori}
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                  DMC Enterprise Solution
                </span>
              </div>

              {/* Title */}
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {portfolio.name}
                </h2>
                <div className="h-1 w-12 bg-sky-500 rounded-full mt-2"></div>
              </div>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                {portfolio.description}
              </p>

              {/* Core Features list */}
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm tracking-wide uppercase">
                  Fitur Utama & Keunggulan Sistem
                </h3>
                <ul className="grid grid-cols-1 gap-2.5">
                  {portfolio.fitur_utama.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                      <div className="w-5 h-5 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} className="text-emerald-500 dark:text-emerald-400 font-black" />
                      </div>
                      <span className="leading-relaxed font-sans">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack used */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 font-mono tracking-wider uppercase">
                  TEKNOLOGI STACK
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {portfolio.teknologi.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 text-slate-705 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Hand: Dashboard preview mockup widget & action links */}
            <div className="lg:col-span-5 flex flex-col items-stretch space-y-6">
              
              {/* Render simulated dashboard */}
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850/60 flex items-center justify-center">
                <DashboardMockup type={portfolio.thumbnail} name={portfolio.name} />
              </div>

              {/* Instant CTAs inside the modal */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleDemoRequest}
                  className="w-full inline-flex items-center justify-center gap-2 bg-indigo-650 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs py-3.5 px-4 rounded-xl shadow-lg cursor-pointer animate-none"
                >
                  <Laptop size={14} />
                  <span>Request Live Demo Gratis</span>
                </button>

                <a
                  href={`https://wa.me/62${company.whatsapp.substring(1)}?text=${encodeURIComponent(`Halo PT. Darmawan Multi Corp, saya ingin berkonsultasi mengenai implementasi sistem: "${portfolio.name}". Boleh minta rincian estimasi pengerjaan?`)}`}
                  target="_blank"
                  rel="noreferrer"
                  referrerPolicy="no-referrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 font-bold text-xs py-3 px-4 rounded-xl transition-all border border-slate-205 dark:border-slate-700"
                >
                  <MessageSquare size={13} className="text-[#128C7E]" />
                  <span>Konsultasi Teknis via WhatsApp</span>
                </a>
              </div>

              {/* Guaranteed disclaimer badge */}
              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl text-center">
                <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                  Semua sistem yang dikembangkan disertai garansi pemeliharaan bebas bug, modul dokumentasi teknis, dan training admin gratis.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
