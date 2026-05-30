import { useState, ChangeEvent, FormEvent } from "react";
import { Send, CheckCircle, Shield, Sparkles, MessageSquare } from "lucide-react";
import { Company } from "../types";

interface ContactFormProps {
  company: Company;
}

export default function ContactForm({ company }: ContactFormProps) {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    perusahaan: "",
    whatsapp: "",
    layanan: "erp",
    pesan: ""
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Validate simple required
    if (!formData.nama || !formData.email || !formData.whatsapp) {
      alert("Mohon isi nama, email, dan Whatsapp Anda terlebih dahulu.");
      return;
    }

    setSubmitted(true);
  };

  const handleLaunchWhatsApp = () => {
    const detailLayanan = {
      erp: "ERP System (Enterprise Resource Planning)",
      crm: "CRM Sales Management",
      hris: "HRIS & Payroll System",
      healthcare: "SIMRS Rumah Sakit & Klinik",
      inventory: "Inventory & Warehouse Stock",
      retail: "Omnichannel POS & Retail System",
      booking: "Booking & Ticket Gateway",
      custom: "Sistem Kustom / Solusi Lainnya"
    }[formData.layanan] || "Sistem IT Kustom";

    const text = `Halo PT. Darmawan Multi Corp,\n\nNama saya *${formData.nama}* dari perusahaan *${formData.perusahaan || "-"}*.\nSaya tertarik dengan solusi *${detailLayanan}*.\n\n*Kontak:* ${formData.whatsapp}\n*Email:* ${formData.email}\n*Kebutuhan:* ${formData.pesan || "Mohon info brosur dan daftar harga."}\n\nTerima kasih.`;
    
    const url = `https://wa.me/62${company.whatsapp.substring(1)}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noreferrer");
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-indigo-600"></div>
      
      {submitted ? (
        <div className="p-8 md:p-12 text-center space-y-6 flex flex-col items-center justify-center min-h-[450px] animate-in fade-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
            <CheckCircle size={36} className="animate-bounce" />
          </div>
          
          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Permintaan Konsultasi Diterima!
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Terima kasih *{formData.nama}*, rincian konsultasi Anda telah disimpan. Untuk respon kilat, silakan teruskan data konsultasi ini langsung ke WhatsApp Konsultan Senior kami.
            </p>
          </div>

          <div className="w-full max-w-sm pt-4">
            <button
              onClick={handleLaunchWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075e54] text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-lg hover:shadow-emerald-500/15 transition-all cursor-pointer"
            >
              <MessageSquare size={16} />
              <span>Kirim detail ke WA DMC Corp</span>
            </button>
            
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ nama: "", email: "", perusahaan: "", whatsapp: "", layanan: "erp", pesan: "" });
              }}
              className="mt-3 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 underline font-mono cursor-pointer"
            >
              Atur Ulang Pengisian Form
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Ajukan Form Konsultasi IT
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Gratis estimasi anggaran pengerjaan & perancangan arsitektur awal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nama */}
            <div className="space-y-1.5">
              <label htmlFor="nama" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Nama Lengkap <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="nama"
                name="nama"
                required
                value={formData.nama}
                onChange={handleChange}
                placeholder="cth: Ahmad Ridwan"
                className="w-full text-xs font-sans border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-220 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Email Perusahaan / Pribadi <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="cth: ahmad@perusahaan.com"
                className="w-full text-xs font-sans border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-220 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nama Perusahaan */}
            <div className="space-y-1.5">
              <label htmlFor="perusahaan" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Nama Perusahaan <span className="text-slate-400">(Opsional)</span>
              </label>
              <input
                type="text"
                id="perusahaan"
                name="perusahaan"
                value={formData.perusahaan}
                onChange={handleChange}
                placeholder="cth: PT Agro Maju Mandiri"
                className="w-full text-xs font-sans border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-220 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>

            {/* WA/Handphone */}
            <div className="space-y-1.5">
              <label htmlFor="whatsapp" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Nomor WhatsApp <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                required
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="cth: 081234567890"
                className="w-full text-xs font-sans border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-220 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Solusi Dropdown */}
          <div className="space-y-1.5">
            <label htmlFor="layanan" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Jenis Solusi Utama Yang Dibutuhkan <span className="text-rose-500">*</span>
            </label>
            <select
              id="layanan"
              name="layanan"
              value={formData.layanan}
              onChange={handleChange}
              className="w-full text-xs font-sans border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-220 focus:outline-none focus:border-sky-500 focus:bg-white cursor-pointer"
            >
              <option value="erp">Enterprise Resource Planning (ERP)</option>
              <option value="crm">Sistem Customer Relation (CRM)</option>
              <option value="hris">HRIS & Penggajian Karyawan</option>
              <option value="healthcare">Sistem Rumah Sakit & Klinik (SIMRS)</option>
              <option value="inventory">Sistem Inventory & Manajemen Aset</option>
              <option value="retail">Retail POS & Omnichannel System</option>
              <option value="booking">Booking System & Payment Gateway</option>
              <option value="custom">Pengembangan Custom App Lainnya</option>
            </select>
          </div>

          {/* Keterangan Pesan */}
          <div className="space-y-1.5">
            <label htmlFor="pesan" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Deskripsi Singkat Kebutuhan Sistem Anda
            </label>
            <textarea
              id="pesan"
              name="pesan"
              rows={3}
              value={formData.pesan}
              onChange={handleChange}
              placeholder="Jelaskan kendala bisnis atau fitur-fitur utama spesifik yang Anda inginkan..."
              className="w-full text-xs font-sans border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-220 focus:outline-none focus:border-sky-500 focus:bg-white resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs py-3 rounded-xl shadow-md transition-all cursor-pointer"
          >
            <Send size={13} />
            <span>Kirim Permintaan Konsultasi</span>
          </button>

          <div className="flex justify-between items-center text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <span className="flex items-center gap-1">
              <Shield size={10} className="text-[#0284c7]" /> Garansi data rahasia (NDA)
            </span>
            <span>Balasan cepat dalam 24 Jam</span>
          </div>

        </form>
      )}
    </div>
  );
}
