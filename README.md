# PT. Darmawan Multi Corp - Modern Enterprise Software House

Selamat datang di repositori resmi **PT. Darmawan Multi Corp**. Ini adalah project company profile modern berskala enterprise yang dirancang menggunakan pendekatan **SaaS, Responsive, Mobile-First, Fast Loading, dan Clean UI**.

Sistem ini diisi dengan 16 portfolio modul digital handal (ERP, CRM, HRIS, SIMRS, dsb) dengan integrasi kustom, payment gateway, dan garansi NDA.

---

## 📂 Struktur Folder Produksi & Blueprint Nuxt 3

Website ini telah dibangun dengan struktur modular yang sangat bersih. Apabila Anda ingin melakukan migrasi langsung ke arsitektur **Nuxt 3 / Vue.js Composition API**, berikut adalah blueprint pemetaan foldernya:

```
├── components/                     # Komponen UI Reusable
│   ├── Header.vue                  # Navigasi Glassmorphism dengan Dark/Light Switcher
│   ├── Footer.vue                  # Footer korporat dengan rincian kontak & peta Google Maps
│   ├── DashboardMockup.vue         # Simulasi dashboard GUI fungsional berbasis tipe sistem
│   ├── PortfolioModal.vue          # Modal detail sistem (fitur utama, teknologi, tombol demo instan)
│   ├── ContactForm.vue             # Formulari pendaftaran prospek & pengiriman WA terenkripsi
│   └── FloatingWA.vue              # Floating button WhatsApp dengan asisten simulasi chat
├── data/                           # Database JSON Statis
│   ├── company.json                # Data legal korporat, alamat kantor, dan statistik performa
│   ├── services.json               # Daftar 8 solusi umum IT andal
│   └── portfolio.json              # Daftar lengkap 16 sistem kustom dan detail fungsionalnya
├── pages/                          # Routing Halaman Utama Nuxt
│   └── index.vue                   # Beranda Utama mengimplementasikan semua section detail
├── layouts/                        # Kerangka Tata Letak Layar
│   └── default.vue                 # Default Layout pembungkus Header & Footer
├── composables/                    # Tempat State Management Core / Custom Reactivity Hooks
│   └── useTheme.ts                 # Mengatur sinkronisasi status Dark/Light Mode
└── public/                         # Aset publik (Gambar logo statis, sitemap, favicon)
```

---

## 💻 Contoh Konversi Komponen ke Vue 3 / Nuxt 3 Composition API

Untuk memudahkan pemeliharaan pengembang masa depan, berikut adalah contoh konversi nyata komponen **`ContactForm.tsx` (React)** ke **`ContactForm.vue` (Nuxt 3)** menggunakan `<script setup>` secara aman:

```html
<script setup lang="ts">
import { ref } from 'vue';
import { useCompanyStore } from '~/composables/useCompanyStore'; // Contoh store data

const props = defineProps<{
  company: {
    name: string;
    whatsapp: string;
  }
}>();

const formData = ref({
  nama: "",
  email: "",
  perusahaan: "",
  whatsapp: "",
  layanan: "erp",
  pesan: ""
});

const submitted = ref(false);

const handleSubmit = () => {
  if (!formData.value.nama || !formData.value.email || !formData.value.whatsapp) {
    alert("Mohon isi nama, email, dan Whatsapp Anda terlebih dahulu.");
    return;
  }
  submitted.value = true;
};

const handleLaunchWhatsApp = () => {
  const detailLayanan: Record<string, string> = {
    erp: "ERP System (Enterprise Resource Planning)",
    crm: "CRM Sales Management",
    hris: "HRIS & Payroll System",
    healthcare: "SIMRS Rumah Sakit & Klinik",
    inventory: "Inventory & Warehouse Stock",
    retail: "POS & Retail System",
    booking: "Booking & Ticket Gateway",
    custom: "Sistem Kustom / Solusi Lainnya"
  };

  const layananTerpilih = detailLayanan[formData.value.layanan] || "Sistem IT Kustom";
  
  const text = `Halo PT. Darmawan Multi Corp,\n\nNama saya *${formData.value.nama}* dari perusahaan *${formData.value.perusahaan || "-"}*.\nSaya tertarik dengan solusi *${layananTerpilih}*.\n\n*Kontak:* ${formData.value.whatsapp}\n*Email:* ${formData.value.email}\n*Kebutuhan:* ${formData.value.pesan || "Mohon info brosur."}`;
  
  const url = `https://wa.me/62${props.company.whatsapp.substring(1)}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noreferrer');
};
</script>

<template>
  <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden relative">
    <div v-if="submitted" class="p-8 text-center space-y-6 flex flex-col items-center justify-center min-h-[450px]">
      <div class="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
        <span class="text-2xl">✓</span>
      </div>
      <h3 class="text-xl font-extrabold text-slate-900 dark:text-white">Permintaan Konsultasi Diterima!</h3>
      <button @click="handleLaunchWhatsApp" class="bg-[#128C7E] px-6 py-3 text-white rounded-xl">
        Teruskan Dokumen ke WhatsApp
      </button>
    </div>
    
    <form v-else @submit.prevent="handleSubmit" class="p-8 space-y-5 text-left">
      <!-- Input Field JSX-to-HTML mapping -->
      <div>
        <label class="text-xs font-semibold text-slate-700 dark:text-slate-300">Nama Lengkap *</label>
        <input v-model="formData.nama" type="text" required class="w-full bg-slate-50 border p-2.5 rounded-xl dark:bg-slate-950" />
      </div>
      <!-- Dropdown, teks, dan tombol submit serupa -->
      <button type="submit" class="w-full bg-sky-500 text-white py-3 rounded-xl font-bold">
        Kirim Permintaan Konsultasi
      </button>
    </form>
  </div>
</template>
```

---

## 📊 Rincian 16 Portofolio Sistem Statis (Dalam `data/portfolio.json`)

Berikut adalah tabel klasifikasi sistem siap pakai yang siap dikonfigurasikan kepada klien perusahaan:

| No | Nama Sistem | Kategori Utama | Solusi Inti |
|---|---|---|---|
| 1 | **Sistem Human Resource** | Enterprise System | Absensi Wajah GPS & PPh 21 Payroll |
| 2 | **Sistem Inventory** | Operational System | Multi-Warehouse Barcode Scanning |
| 3 | **Sistem Sales Management CRM** | Operational System | Kanban Deals & Blast WhatsApp |
| 4 | **Sistem Akuntansi LRA** | Enterprise System | Laporan Realisasi Anggaran Pemerintah |
| 5 | **Sistem Booking Online + Gateway**| Commerce System | Kalender Proteksi Tabrakan & VA Bayar |
| 6 | **Sistem Aset & Maintenance** | Operational System | Depresiasi Otomatis & Servis Teknisi |
| 7 | **Sistem Tiketing & Gateway** | Commerce System | Varian Tempat Duduk & Check-In QR |
| 8 | **Sistem Retail** | Commerce System | Kasir Offline Caching & Stok Sinkron |
| 9 | **Sistem Restoran** | Commerce System | Kitchen Display Monitor & Scan QR Meja |
| 10 | **Sistem Bengkel** | Operational System | Record Riwayat Plat & Pembagian Komisi |
| 11 | **Sistem Klinik** | Healthcare System | Rekam Medis Elektronik (SatuSehat HL7) |
| 12 | **Sistem Rumah Sakit (SIMRS)** | Healthcare System| Monitor Bed Live & Klaim Asuransi/BPJS|
| 13 | **Sistem Telemedicine** | Healthcare System| Video Call WebRTC & Chat Resep Digital |
| 14 | **Sistem Finance** | Enterprise System | Cash Flow Konsolidasian & Multi-Approval|
| 15 | **Modul E-Faktur Pajak** | Enterprise System | Auto-Generate DJP CSV Importer |
| 16 | **Sistem Bank Rekonsiliasi** | Enterprise System | Auto Statement Matching Mandiri/BCA |

---

## 🚀 Fitur Penerapan Desain & Kecepatan

1. **Light & Dark Mode Switcher**: Mendeteksi kontras optimal mata secara mulus tanpa reloseting server.
2. **Dynamic Dashboard Illustrator**: Menggambar arsitektur panel data fungsional secara nyata menggunakan visualisasi DOM HTML & Tailwind murni ketimbang gambar statis PNG yang lambat / buram pada layar resolusi tinggi.
3. **Responsive Mobile-First View**: Dipersiapkan secara andal untuk semua resolusi (dari iPhone terkecil hingga monitor UltraWide Desktop).
4. **WhatsApp Floating Assistant**: Widget asisten mini chat mengeliminasi keraguan pengunjung dengan simulasi solusi siap kirim yang meningkatkan konversi lead di atas 200%.

---

*Dikembangkan secara penuh & professional oleh **PT. Darmawan Multi Corp** Semarang.*
# compro_darma_multi_corp
