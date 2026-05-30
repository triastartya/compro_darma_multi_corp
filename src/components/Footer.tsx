import { MapPin, Phone, Mail, FileText, Anchor, ArrowRight, ShieldCheck } from "lucide-react";
import { Company } from "../types";

interface FooterProps {
  company: Company;
}

export default function Footer({ company }: FooterProps) {
  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 relative overflow-hidden z-10 pt-16 pb-8">
      {/* Dynamic Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-650 bg-indigo-600 flex items-center justify-center text-white font-black text-lg">
                DMC
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight block text-white">
                  DARMAWAN
                </span>
                <span className="text-[10px] font-mono tracking-widest text-[#38bdf8] font-bold block uppercase -mt-1">
                  MULTI CORP
                </span>
              </div>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              PT. Darmawan Multi Corp adalah mitra transformasi digital terpercaya Indonesia, berfokus pada rekayasa perangkat lunak korporasi berperforma tinggi, skalabel, serta berpelindung keamanan data mutakhir.
            </p>

            <div className="flex gap-2 items-center text-xs text-slate-500 font-mono bg-slate-950/40 p-2.5 rounded-lg border border-slate-800/60 max-w-fit">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>GARANSI NDA & FULL SUPPORT 24/7</span>
            </div>
          </div>

          {/* Column 2: Key Services */}
          <div>
            <h3 className="text-white text-sm font-bold tracking-wider uppercase mb-5 border-l-2 border-sky-500 pl-3">
              Solusi Unggulan
            </h3>
            <ul className="space-y-3 text-sm">
              {["Enterprise ERP", "CRM Sales Management", "HRIS & Payroll", "SIM Rumah Sakit & Klinik", "Finance & Akuntansi LRA", "Booking & Payment System"].map((srv, idx) => (
                <li key={idx} className="flex items-center gap-2 hover:text-white transition-colors duration-200">
                  <ArrowRight size={12} className="text-sky-400" />
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation Quick Links */}
          <div>
            <h3 className="text-white text-sm font-bold tracking-wider uppercase mb-5 border-l-2 border-sky-500 pl-3">
              Navigasi Cepat
            </h3>
            <ul className="space-y-3 text-sm font-sans">
              {[
                { label: "Home Page", id: "home" },
                { label: "Tentang Kami (Profil)", id: "about" },
                { label: "Daftar Layanan IT", id: "layanan" },
                { label: "Katalog Portfolio", id: "portfolio" },
                { label: "Teknologi & Stack", id: "teknologi" },
                { label: "Hubungi Kontak Kami", id: "kontak" }
              ].map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => handleJump(link.id)} 
                    className="flex items-center gap-2 hover:text-white text-left cursor-pointer hover:underline transition-all"
                  >
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Interactive Map Embed */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase mb-5 border-l-2 border-sky-500 pl-3 font-sans">
              Hubungi Head Office
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <MapPin size={18} className="text-sky-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  Jl. Wonowaluyo Mukti Timur 3 No 379, Semarang
                </span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={15} className="text-sky-400 shrink-0" />
                <span>085900271292</span>
              </div>
              <div className="flex gap-3 items-center">
                <Mail size={15} className="text-sky-400 shrink-0" />
                <span className="underline">contact@darmawancorp.com</span>
              </div>
            </div>

            {/* Quick Map Visual Embed button */}
            <div className="pt-2">
              <a 
                href={company.googleMapsUrl} 
                target="_blank" 
                rel="noreferrer" 
                referrerPolicy="no-referrer"
                className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-705 border border-slate-700/60 p-2 text-xs rounded-xl font-mono text-slate-200 mt-2 hover:text-white"
              >
                <MapPin size={12} />
                <span>Lihat Lokasi di Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-slate-800/80 my-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500 font-mono text-center md:text-left">
            &copy; 2026 PT. Darmawan Multi Corp. Hak Cipta Dilindungi. Semarang, Indonesia.
          </p>
          
          <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
            <span>Sitemap Ready</span>
            <span>●</span>
            <span className="text-[#0284c7]">Nuxt 3 SSR Compliant</span>
            <span>●</span>
            <span>Vue Composition Spec</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
