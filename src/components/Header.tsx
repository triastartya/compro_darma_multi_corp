import { useState, useEffect } from "react";
import { Menu, X, Sparkles, MessageSquare } from "lucide-react";
import { Company } from "../types";

interface HeaderProps {
  company: Company;
}

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "Tentang Kami" },
  { href: "#layanan", label: "Layanan" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#teknologi", label: "Teknologi" },
  { href: "#kontak", label: "Kontak" }
];

export default function Header({ company }: HeaderProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to style the header (shadow, blur) and toggle active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple implementation of scroll spy
      const sections = navLinks.map(link => link.href.substring(1));
      let currentSection = "home";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3" 
        : "bg-transparent py-5"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <a href="#home" className="flex items-center gap-2" onClick={() => handleNavClick("#home")}>
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-600/10">
              DMC
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight block text-slate-900 dark:text-white">
                DARMAWAN
              </span>
              <span className="text-[10px] font-mono tracking-widest text-[#0284c7] font-bold block uppercase -mt-1">
                MULTI CORP
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`relative py-1.5 transition-colors cursor-pointer ${
                      activeSection === link.href.substring(1)
                        ? "text-sky-600 dark:text-sky-400 font-semibold"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {link.label}
                    {activeSection === link.href.substring(1) && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500 dark:bg-sky-400 rounded-full" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Consultation Call Action Link */}
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#kontak");
              }}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-md cursor-pointer transition-all duration-300"
            >
              <MessageSquare size={13} />
              <span>Konsultasi Gratis</span>
            </a>
          </nav>

          {/* Mobile Right Buttons */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-705 dark:text-slate-300 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden animate-in fade-in slide-in-from-top-4 duration-300 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 py-4 px-4 absolute top-full left-0 right-0 shadow-lg">
          <ul className="space-y-3 font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`w-full text-left py-2 px-3 rounded-lg text-sm block cursor-pointer ${
                    activeSection === link.href.substring(1)
                      ? "bg-sky-500/10 text-sky-600 dark:text-sky-400 font-semibold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <a
              href={`https://wa.me/62${company.whatsapp.substring(1)}?text=Halo%20PT.%20Darmawan%20Multi%20Corp%2C%20saya%20ingin%20berkonsultasi%20mengenai%20pembuatan%20software...`}
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#128C7E] text-white hover:bg-[#075e54] font-semibold text-sm py-3 px-4 rounded-xl shadow-md transition-colors"
            >
              <MessageSquare size={16} />
              <span>Konsultasi WA: {company.whatsappFormatted}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
