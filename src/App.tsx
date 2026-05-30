import { useState, useEffect } from "react";
import { 
  Briefcase, Users, UserCheck, HeartPulse, Layers, 
  ShoppingBag, CreditCard, LineChart, Shield, Zap, 
  Search, Eye, Sparkles, HelpCircle, Code, ChevronRight,
  Database, Laptop, ArrowRight, Check, MapPin, Phone, Mail
} from "lucide-react";

import companyData from "./data/company.json";
import servicesData from "./data/services.json";
import portfoliosData from "./data/portfolio.json";

import { Company, Service, Portfolio } from "./types";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWA from "./components/FloatingWA";
import PortfolioModal from "./components/PortfolioModal";
import ContactForm from "./components/ContactForm";
import DashboardMockup from "./components/DashboardMockup";

// Cast JSON mock imports
const company = companyData as Company;
const services = servicesData as Service[];
const portfolios = portfoliosData as Portfolio[];

// Dynamic Icon Renderer
const IconComponent = ({ name, className, size }: { name: string; className?: string; size?: number }) => {
  switch (name) {
    case "Briefcase": return <Briefcase className={className} size={size} />;
    case "Users": return <Users className={className} size={size} />;
    case "UserCheck": return <UserCheck className={className} size={size} />;
    case "HeartPulse": return <HeartPulse className={className} size={size} />;
    case "Layers": return <Layers className={className} size={size} />;
    case "ShoppingBag": return <ShoppingBag className={className} size={size} />;
    case "CreditCard": return <CreditCard className={className} size={size} />;
    case "LineChart": return <LineChart className={className} size={size} />;
    default: return <Briefcase className={className} size={size} />;
  }
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activePortfolio, setActivePortfolio] = useState<Portfolio | null>(null);

  // Sync document background for clean light theme
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("dark");
    root.style.backgroundColor = "#f8fafc"; // set slate-50 as public background
  }, []);

  // Filter Portfolios based on category selection & search query
  const filteredPortfolios = portfolios.filter(p => {
    const matchesCategory = selectedCategory === "All" || p.kategori === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.teknologi.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const categories = [
    "All",
    "Enterprise System",
    "Healthcare System",
    "Commerce System",
    "Operational System"
  ];

  return (
    <div className="min-h-screen font-sans antialiased selection:bg-indigo-500 selection:text-white transition-colors duration-300 bg-slate-50 text-slate-900">
      
      {/* Header element */}
      <Header company={company} />

      {/* 1. HERO SECTION */}
      <section id="home" className="pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading, subtitle and actions */}
            <div className="lg:col-span-7 space-y-6 text-left md:pr-4">
              
              <div className="inline-flex items-center gap-2 bg-sky-500/10 dark:bg-sky-950/40 border border-sky-500/30 px-3 py-1.5 rounded-full text-xs font-semibold text-sky-600 dark:text-sky-300">
                <Sparkles size={12} className="text-amber-500" />
                <span>Enterprise Custom Software Specialists</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight leading-[1.121]">
                Sistem Software <span className="text-sky-600 dark:text-sky-450 dark:text-sky-400">Skala Korporat</span> Menjawab Hambatan Operasional Bisnis Anda.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl font-sans">
                PT. Darmawan Multi Corp merancang, mendeploy, dan merawat sistem terintegrasi performa tinggi. Mulai dari ERP, CRM, SIMRS, HRIS, hingga Bank Rekonsiliasi, kami membangun infrastruktur digital berkeamanan data paling andal (Security Sandbox & NDA Guaranteed).
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href="#kontak"
                  className="bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold py-3.5 px-6 rounded-xl text-center shadow-md cursor-pointer"
                >
                  Konsultasi Gratis Sekarang
                </a>
                
                <a
                  href="#portfolio"
                  className="bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-205 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold py-3.5 px-6 rounded-xl text-center cursor-pointer transition-all"
                >
                  Lihat 16 Sistem Portfolio
                </a>
              </div>

              {/* Client highlights */}
              <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800/60 grid grid-cols-3 gap-4 text-left">
                <div>
                  <span className="text-xl md:text-2xl font-black text-sky-600 dark:text-sky-400 block font-mono">100%</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">SLA Bebas Bug & Garansi</span>
                </div>
                <div>
                  <span className="text-xl md:text-2xl font-black text-sky-600 dark:text-sky-400 block font-mono">&lt; 50ms</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">Respons Kueri Database</span>
                </div>
                <div>
                  <span className="text-xl md:text-2xl font-black text-sky-600 dark:text-sky-400 block font-mono">PWA Only</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">Instan Akses Semua Gawai</span>
                </div>
              </div>

            </div>

            {/* Right Column: Dynamic Graphic Mockup Showcase */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              
              {/* Backing structural grid graphics */}
              <div className="absolute inset-0 bg-slate-200/30 dark:bg-slate-900/10 border border-dashed border-slate-300 dark:border-slate-800/40 rounded-3xl -z-10 transform rotate-1"></div>
              
              <div className="space-y-4 w-full relative">
                
                {/* Simulated Floating Windows */}
                <div className="absolute -left-10 -bottom-6 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl shadow-xl z-20 space-y-1 transform -rotate-2 select-none">
                  <span className="text-[9px] font-bold text-emerald-500 font-mono block">SECURED CONNECTIONS</span>
                  <p className="text-[10px] text-slate-600 dark:text-slate-300 font-bold leading-normal">Kunci Enkripsi AES-256 bits Aktif</p>
                  <div className="w-12 h-1 bg-emerald-500 rounded-full"></div>
                </div>

                <div className="absolute -right-6 -top-6 w-36 bg-slate-900/90 border border-slate-700/50 p-3.5 rounded-2xl shadow-xl z-20 text-center select-none transform rotate-3 text-slate-200 space-y-1">
                  <span className="text-[8px] text-slate-400 font-mono block uppercase">NUXX 3 SSR READY</span>
                  <p className="text-[10px] font-black text-white leading-normal">Ultra Fast Speed</p>
                  <span className="text-[8px] bg-sky-500/10 border border-sky-500/30 text-sky-400 px-1 py-0.5 rounded">Core-Engine</span>
                </div>

                {/* Primary Mockup */}
                <div className="scale-100 md:scale-105 duration-300 transform transition-transform hover:scale-110">
                  <DashboardMockup type="hris_dashboard" name="Sistem Utama Darmawan Corp" />
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. COMPANY STATISTICS */}
      <section className="py-12 bg-slate-100 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800 relative z-10 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {company.statistics.map((stat, idx) => {
              // Custom icon selection based on ID
              let statIcon = <Briefcase size={22} className="text-sky-500" />;
              if (stat.id === "clients") statIcon = <Users size={22} className="text-emerald-500" />;
              if (stat.id === "retention") statIcon = <UserCheck size={22} className="text-rose-500" />;
              if (stat.id === "engineers") statIcon = <Code size={22} className="text-indigo-500" />;

              return (
                <div 
                  key={idx} 
                  className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-5 rounded-2xl flex items-center gap-4 hover:shadow-md transition-all text-left"
                >
                  <div className="w-11 h-11 bg-slate-50 dark:bg-slate-950 rounded-xl flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-800">
                    {statIcon}
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-2xl md:text-3xl font-extrabold text-indigo-650 text-indigo-600 dark:text-sky-400 block font-mono">
                      {stat.value}
                    </span>
                    <span className="text-[10px] tracking-wide font-semibold text-slate-550 dark:text-slate-400 uppercase block font-sans leading-tight">
                      {stat.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. KEUNGGULAN PERUSAHAAN (Why PT. Darmawan Multi Corp) */}
      <section id="about" className="py-20 relative z-10 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section heading */}
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-500 dark:text-sky-400 font-bold block">
              Darmawan Corporate Strengths
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Mengapa Korporasi Memilih Solusi IT Kami?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Kami sadar bahwa kestabilan sistem perangkat lunak adalah denyut syaraf bisnis Anda. Setiap kode dirancang dengan penekanan pada integritas tinggi, skalabilitas, dan pertahanan data tingkat lanjut.
            </p>
          </div>

          {/* Grid Value propositions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {company.values.map((v, idx) => {
              // Select custom iconography
              let valIcon = <Shield className="text-sky-500" size={24} />;
              if (idx === 1) valIcon = <Zap className="text-amber-500" size={24} />;
              if (idx === 2) valIcon = <UserCheck className="text-emerald-500" size={24} />;

              return (
                <div 
                  key={idx} 
                  className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6.5 hover:border-sky-500 dark:hover:border-sky-500 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-4 text-left"
                >
                  <div className="w-12 h-12 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center shrink-0">
                    {valIcon}
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="font-extrabold text-[#0f172a] dark:text-white text-base tracking-tight">
                      {v.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {v.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400">
                    Standard Audit Ready <ChevronRight size={10} />
                  </span>
                </div>
              );
            })}
          </div>

          {/* About Company Extra Info cards */}
          <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 md:p-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-lg font-bold text-[#0f172a] dark:text-white tracking-tight">
                PT. Darmawan Multi Corp: Pengembang Unggul Terdaftar Resmi
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Didirikan dengan visi membawa keunggulan rekayasa software tingkat lanjut ke seluruh organisasi di Nusantara, kami telah mendistribusikan lebih dari 150 sistem web terkompilasi, aplikasi mobile yang responsif, serta integrasi API andal. Seluruh personel kami terdiri atas tim rekayasa software senior dengan pengawasan ketat, bersertifikasi, dan patuh terhadap jaminan standar kualitas pengodean ISO.
              </p>
              <div className="flex flex-wrap gap-4 text-[10px] text-slate-500 font-mono">
                <span className="flex items-center gap-1"><Check size={12} className="text-[#0284c7]" /> Head Office: Semarang Indah</span>
                <span className="flex items-center gap-1"><Check size={12} className="text-[#0284c7]" /> Berbadan Hukum PT Resmi</span>
                <span className="flex items-center gap-1"><Check size={12} className="text-[#0284c7]" /> Jaminan Non-Disclosure Agreement (NDA)</span>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <a
                href={`https://wa.me/62${company.whatsapp.substring(1)}?text=Halo%20PT.%20Darmawan%20Multi%20Corp%2C%20bisa%20diskusi%20mengenai%20kelegalan%20dan%20dokumen%20profil%20perusahaan...`}
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-colors w-full sm:w-auto cursor-pointer"
              >
                <span>Unduh Company Profile PDF</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 4. DAFTAR LAYANAN (Services List) */}
      <section id="layanan" className="py-20 bg-slate-100 dark:bg-slate-900/30 border-y border-slate-205 dark:border-slate-800/80 relative z-10 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section heading */}
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0284c7] dark:text-sky-400 font-bold block">
              Darmawan Corporate Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Solusi IT Terintegrasi Kategori Menengah & Makro
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Layanan rekayasa software siap pakai dan kustom penuh yang dirancang khusus untuk meningkatkan profitabilitas serta memangkas inefisiensi pengerjaan operasional Anda.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div 
                key={service.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-5.5 flex flex-col items-stretch hover:shadow-lg hover:border-sky-500/50 dark:hover:border-sky-500/40 hover:-translate-y-1 transition-all duration-300 text-left"
              >
                {/* Header card info */}
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                    <IconComponent name={service.icon} size={20} />
                  </div>
                  <span className="text-[9px] font-mono tracking-wider font-semibold uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700/60">
                    {service.badge}
                  </span>
                </div>

                {/* Text and desc */}
                <div className="space-y-2 flex-1">
                  <h3 className="font-extrabold text-[#0f172a] dark:text-white text-sm tracking-tight leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>

                {/* Sub features list */}
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                    PRODUK UTAMA:
                  </span>
                  <ul className="space-y-1.5">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5 text-[10px] text-slate-600 dark:text-slate-350">
                        <Check size={11} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-tight font-sans">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Micro CTA footer */}
                <div className="pt-4 mt-auto">
                  <a
                    href={`https://wa.me/62${company.whatsapp.substring(1)}?text=Halo%20PT.%20Darmawan%20Multi%20Corp%2C%20saya%20tertarik%20dengan%20layanan%3A%20"${service.title}".%20Bolehkah%20meminta%20konsultasi%20singkat%3F`}
                    target="_blank"
                    rel="noreferrer"
                    referrerPolicy="no-referrer"
                    className="w-full inline-flex items-center justify-center gap-1 bg-slate-50 dark:bg-slate-950 hover:bg-sky-500/10 hover:text-[#0284c7] border border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[11px] py-1.5 px-3 rounded-lg text-center cursor-pointer"
                  >
                    <span>Ajukan Tanya Solusi</span>
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. PORTFOLIO UNGGULAN (16 Systems filterable) */}
      <section id="portfolio" className="py-20 relative z-10 scroll-mt-12 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="max-w-3xl mb-10 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-500 dark:text-sky-400 font-bold block">
              Darmawan Portfolio Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Eksplorasi 16 Solusi Sistem yang Telah Kami Bangun
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              Kami merancang arsitektur modular yang stabil dan mudah dikustomisasi. Klik pada kartu sistem untuk mengeksplorasi modul kueri, fitur detail, demo, serta konfigurasi teknologi.
            </p>
          </div>

          {/* Filtering Tabs & Search Bar Row */}
          <div className="flex flex-col gap-4 mb-8">
            {/* Category horizontal scroll list */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all select-none cursor-pointer ${
                      isActive 
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md" 
                        : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Live Search bar */}
            <div className="w-full max-w-md relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder="Cari sistem, deskripsi, atau teknologi... (cth: Akuntansi, WebRTC)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-sans rounded-xl pl-10 pr-4 py-3 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-slate-800 dark:text-slate-200"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Grid of portfolios */}
          {filteredPortfolios.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPortfolios.map((portfolio) => {
                // Select theme styles based on category
                let cardStroke = "hover:border-sky-500/50";
                let badgeStyle = "bg-sky-500/10 text-sky-600 dark:text-sky-400";
                
                if (portfolio.kategori === "Healthcare System") {
                  cardStroke = "hover:border-emerald-500/50";
                  badgeStyle = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
                } else if (portfolio.kategori === "Commerce System") {
                  cardStroke = "hover:border-rose-500/50";
                  badgeStyle = "bg-rose-500/10 text-rose-600 dark:text-rose-400";
                } else if (portfolio.kategori === "Operational System") {
                  cardStroke = "hover:border-purple-500/50";
                  badgeStyle = "bg-purple-500/10 text-purple-600 dark:text-purple-400";
                }

                return (
                  <div
                    key={portfolio.id}
                    onClick={() => setActivePortfolio(portfolio)}
                    className={`bg-white dark:bg-slate-950 border border-slate-200/60 dark:border-slate-850 rounded-2xl p-5.5 hover:shadow-xl ${cardStroke} hover:-translate-y-1 transition-all duration-300 flex flex-col items-stretch cursor-pointer select-none group relative overflow-hidden`}
                  >
                    {/* Embedded background subtle highlight on hover */}
                    <div className="absolute inset-0 bg-slate-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    {/* Badge & Category row */}
                    <div className="flex justify-between items-center gap-2 mb-3">
                      <span className={`text-[9px] font-mono tracking-wider font-bold uppercase px-2.5 py-0.5 rounded-full ${badgeStyle}`}>
                        {portfolio.kategori}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        DMC sys-node
                      </span>
                    </div>

                    {/* Title and Short Description */}
                    <div className="space-y-2 flex-1 relative z-10 mb-4 text-left">
                      <h3 className="font-extrabold text-[#0f172a] dark:text-white text-base tracking-tight leading-tight group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
                        {portfolio.name}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed max-h-16 overflow-hidden text-ellipsis line-clamp-2">
                        {portfolio.description}
                      </p>
                    </div>

                    {/* Tech tag list */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {portfolio.teknologi.slice(0, 3).map((stack, sIdx) => (
                        <span 
                          key={sIdx} 
                          className="text-[9px] font-mono bg-slate-50 dark:bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded border border-slate-150 dark:border-slate-800"
                        >
                          {stack}
                        </span>
                      ))}
                      {portfolio.teknologi.length > 3 && (
                        <span className="text-[9px] font-mono text-slate-400 font-bold px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">
                          +{portfolio.teknologi.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Action element */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-900 mt-auto flex justify-between items-center relative z-10">
                      <span className="text-[10px] font-mono text-slate-450 dark:text-slate-400 flex items-center gap-1">
                        <Code size={11} className="text-indigo-500" /> Multi-modul
                      </span>
                      
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-500 dark:text-sky-400 group-hover:underline">
                        <span>Lihat Detail</span>
                        <ArrowRight size={12} className="group-hover:translate-x-1 duration-200" />
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 border border-dashed border-slate-250 dark:border-slate-800 rounded-3xl bg-slate-50 dark:bg-slate-900/20 max-w-md mx-auto space-y-3">
              <span className="text-2xl block">🔍</span>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Tidak ada sistem yang cocok</p>
              <p className="text-xs">Coba cari kata kunci lain atau pilih ulang kategori di atas.</p>
              <button 
                onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }} 
                className="text-xs font-mono bg-slate-200 hover:bg-slate-305 dark:bg-slate-800 dark:hover:bg-slate-755 hover:text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Atur Ulang Pencarian
              </button>
            </div>
          )}

        </div>
      </section>

      {/* 6. TEKNOLOGI YANG DIGUNAKAN (Technical stacks explained) */}
      <section id="teknologi" className="py-20 bg-slate-100 dark:bg-slate-900/50 border-y border-slate-205 dark:border-slate-800/80 relative z-10 scroll-mt-12 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side text explanation */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#0284c7] dark:text-sky-400 font-bold block">
                DMC Software Stacks
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Fleksibilitas Framework Modern Berdaya Saing Global
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Pengalaman kami dengan ribuan kueri data membuktikan bahwa perancangan stack yang selektif melahirkan kinerja ultra stabil. Kami memanfaatkan Vue.js, Nuxt 3, React, dan Tailwind CSS untuk menjamin integrasi antarmuka yang lincah, aman, berskala ringan, dan ramah optimasi SEO.
              </p>
              
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 dark:border-emerald-500/10 rounded-xl space-y-2">
                <span className="text-xs font-bold text-emerald-500 dark:text-emerald-400 block font-mono">PWA & SSR READY :</span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal font-sans">
                  Sistem kami terkompilasi dalam mode Server-Side Rendering (SSR) bawaan Nuxt.js / Next.js untuk waktu loading di bawah 1 detik, lengkap dengan installer Progressive Web App (PWA) yang dapat disematkan langsung di ponsel/tablets tanpa mengunduh lewat Play Store.
                </p>
              </div>
            </div>

            {/* Right side tech grid icons block */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: "Vue.js", label: "Client-Side SPA", desc: "Framework reaktif yang melahirkan UI kustom tangguh berbiaya ringan.", highlight: "Reaktif & Adaptif" },
                { name: "Nuxt.js", label: "SSR Enterprise Engine", desc: "Server-side rendering super kilat yang direkomendasikan untuk visibilitas SEO.", highlight: "Nuxt 3 SSR Ready" },
                { name: "TailwindCSS", label: "Atomic CSS Module", desc: "Mengembangkan kerangka visual atomik yang fleksibel pada ukuran layar apa pun.", highlight: "Mobile-First Design" },
                { name: "REST API & JSON", label: "Infrastruktur Data", desc: "Menjamin kueri data terdistribusi andal antar microservices tanpa lag.", highlight: "Database Integrity" },
                { name: "PWA System", label: "Progressive Web App", desc: "Instal aplikasi mandiri dengan fungsionalitas luring dan ikon kustom internal.", highlight: "Offline-First Support" },
                { name: "Responsive Layout", label: "Layout Multi-Gawai", desc: "Penataan fleksibel dioptimalkan untuk performa genggam hingga desktop 4K.", highlight: "Akurasi Resolusi" }
              ].map((tech, idx) => (
                <div 
                  key={idx} 
                  className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-4.5 rounded-2xl flex flex-col justify-between text-left space-y-2.5 hover:border-slate-400 dark:hover:border-slate-700 transition-all select-none"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold text-[#0f172a] dark:text-white font-mono">{tech.name}</span>
                    <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">{tech.label}</span>
                    <p className="text-[10px] text-slate-505 dark:text-slate-400 leading-normal font-sans">{tech.desc}</p>
                  </div>

                  <span className="text-[9px] text-[#0284c7] font-semibold block pt-1 border-t border-slate-100 dark:border-slate-900">
                    {tech.highlight}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 7. WORKFLOW PROJECT (Methodology) */}
      <section className="py-20 relative z-10 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section heading */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0284c7] dark:text-sky-400 font-bold block">
              DMC Agile Engineering Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Metodologi Kanban Agile Penyelesaian Projek Anda
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-sans">
              Kami membagi proses pembuatan software ke dalam 5 fase terukur bergaransi bebas kendala atau keterlambatan waktu serah terima.
            </p>
          </div>

          {/* Workflow numbered step grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { num: "01", phase: "Discovery & Plan", title: "Merumuskan Spesifikasi", desc: "Penyusunan dokumen kebutuhan sistem, mockups, arsitektur, dan penandatanganan NDA formal." },
              { num: "02", phase: "UX Design & Mock", title: "Perancangan UI / UX", desc: "Mendesain skema diagram alur data serta mock-up visual fungsional yang intuitif." },
              { num: "03", phase: "Agile Coding", title: "Metode Iterasi Cepat", desc: "Tim engineer kami memprogram kode bersih secara modular dengan review mingguan." },
              { num: "04", phase: "QA & Sandbox Test", title: "Uji Beban & Keamanan", desc: "Audit bug komprehensif, load testing kueri, dan simulasi penembusan pertahanan siber." },
              { num: "05", phase: "Deploy & Support", title: "Serah Terima & VPS", desc: "Mendeploy sistem ke Cloud/VPS performa tinggi, pelatihan admin, dan garansi pemeliharaan." }
            ].map((step, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-705 transition-all self-stretch py-6"
              >
                {/* Embedded Big numeric background */}
                <span className="absolute -right-2 -top-5 text-6xl md:text-7xl font-sans font-black text-slate-100 dark:text-slate-800/20 select-none -z-10 font-mono">
                  {step.num}
                </span>

                <div className="space-y-4">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-[#0284c7] bg-sky-500/10 dark:bg-sky-500/20 px-2 py-0.5 rounded uppercase">
                    {step.phase}
                  </span>
                  
                  <div className="space-y-1.5">
                    <h4 className="font-extrabold text-[#0f172a] dark:text-white text-sm tracking-tight">
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-505 dark:text-slate-400 leading-relaxed font-sans">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-6">
                  <div 
                    className="bg-indigo-600 h-full" 
                    style={{ width: `${(idx + 1) * 20}%` }}
                  ></div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. INTERACTIVE CTA CONSULTATION & FORM SPLIT */}
      <section id="kontak" className="py-20 bg-slate-100 dark:bg-slate-950 border-t border-slate-205 dark:border-slate-800/80 relative z-10 scroll-mt-12 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Coordinates contact information details */}
            <div className="lg:col-span-5 flex flex-col justify-between pr-4 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-sky-500 dark:text-sky-400 font-bold block">
                  Free Digital Audit Session
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Diskusikan Kebutuhan Sistem Anda Bersama Senior Konsultan Kami
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                  Apakah Anda berniat memperbarui sistem administrasi manual, atau sedang mencari integrator payment gateway lokal yang tangguh? Kami siap memfasilitasi audit dan perancangan awal arsitektur software gratis.
                </p>
              </div>

              {/* Verified Contact Details Grid layout */}
              <div className="space-y-4 bg-white dark:bg-slate-900/60 rounded-2xl border border-slate-200/60 dark:border-slate-800 p-5 font-sans text-sm">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-2">
                  KANTOR PUSAT PT. DARMAWAN MULTI CORP
                </h4>
                
                <div className="space-y-3">
                  <div className="flex gap-4">
                    <MapPin size={24} className="text-sky-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white leading-tight">Alamat Kantor Semarang</p>
                      <p className="text-xs text-slate-600 dark:text-slate-450 leading-relaxed">
                        Jl. Wonowaluyo Mukti Timur 3 No 379, Semarang
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-center">
                    <Phone size={18} className="text-sky-500 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white leading-tight">WhatsApp Bisnis</p>
                      <p className="text-xs text-slate-600 dark:text-slate-450 leading-relaxed">{company.whatsappFormatted}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <Mail size={18} className="text-sky-500 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white leading-tight">Email Administrasi</p>
                      <p className="text-xs text-slate-600 dark:text-slate-450 leading-relaxed block underline">contact@darmawancorp.com</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-150 dark:border-slate-800">
                  <a 
                    href={company.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    referrerPolicy="no-referrer"
                    className="text-xs text-[#0284c7] hover:text-sky-600 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Lacak rute navigasi kantor kami via Maps</span>
                    <ArrowRight size={12} />
                  </a>
                </div>
              </div>

              {/* Conversational support badge */}
              <div className="hidden lg:flex items-center gap-3 text-xs text-slate-500 font-mono bg-slate-200/50 dark:bg-slate-900/40 p-3 rounded-xl border border-[#cbd5e1]/30 dark:border-slate-800/80 max-w-fit">
                <div className="w-5 h-5 rounded bg-emerald-500/15 flex items-center justify-center text-emerald-500">
                  <Check size={12} className="font-bold" />
                </div>
                <span>Garansi respons kilat WhatsApp dalam 10 menit</span>
              </div>
            </div>

            {/* Right Column: Lead Form */}
            <div className="lg:col-span-7">
              <ContactForm company={company} />
            </div>

          </div>
        </div>
      </section>

      {/* 9. PROFESSIONAL FOOTER */}
      <Footer company={company} />

      {/* Portfolio Item Overlay Modal popover */}
      <PortfolioModal 
        portfolio={activePortfolio} 
        onClose={() => setActivePortfolio(null)} 
        company={company} 
      />

      {/* Persistent floating trigger WhatsApp Widget */}
      <FloatingWA company={company} />

    </div>
  );
}
