import { 
  Activity, Users, CreditCard, ShieldCheck, LineChart, 
  Layers, UserCheck, ShoppingBag, HeartPulse, Wrench, 
  FileText, Database, Check, Calendar, TrendingUp 
} from "lucide-react";

interface MockupProps {
  type: string;
  name: string;
}

export default function DashboardMockup({ type, name }: MockupProps) {
  // Select color themes & indicators based on type
  let accentColor = "bg-sky-500";
  let bgGradient = "bg-slate-900/95";

  if (type.includes("hospital") || type.includes("clinic") || type.includes("telemed")) {
    accentColor = "bg-emerald-500";
  } else if (type.includes("pos") || type.includes("retail") || type.includes("resto") || type.includes("booking")) {
    accentColor = "bg-rose-500";
  } else if (type.includes("accounting") || type.includes("finance") || type.includes("reconciliation") || type.includes("efaktur")) {
    accentColor = "bg-sky-500";
  } else if (type.includes("crm") || type.includes("inventory") || type.includes("asset") || type.includes("workshop")) {
    accentColor = "bg-purple-500";
  }

  // Render specific layout inside the window
  const renderLayout = () => {
    switch (type) {
      case "hris_dashboard":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block font-mono">STAF AKTIF</span>
                <span className="text-lg font-bold text-white block">184</span>
                <span className="text-[9px] text-emerald-400 font-mono">● 98.7% On Time</span>
              </div>
              <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block font-mono">PAYROLL DES</span>
                <span className="text-lg font-bold text-emerald-400 block">Rp 842M</span>
                <span className="text-[9px] text-slate-400 font-mono">Tax PPh21 Clear</span>
              </div>
              <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block font-mono">CUTI PENDING</span>
                <span className="text-lg font-bold text-amber-400 block">3 Pengajuan</span>
                <span className="text-[9px] text-sky-400 font-mono">Need Approval</span>
              </div>
            </div>
            
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/50 space-y-2">
              <span className="text-xs font-semibold text-white block">Kehadiran Geo-Fencing Terkini</span>
              <div className="space-y-1.5 font-mono text-[10px]">
                <div className="flex justify-between items-center text-slate-300 bg-slate-900/50 p-1.5 rounded">
                  <span className="flex items-center gap-1"><UserCheck size={10} className="text-emerald-400" /> Budi Prasetyo</span>
                  <span className="text-slate-500">Kantor Semarang</span>
                  <span className="text-emerald-400 font-bold">07:58 (In)</span>
                </div>
                <div className="flex justify-between items-center text-slate-300 bg-slate-900/50 p-1.5 rounded">
                  <span className="flex items-center gap-1"><UserCheck size={10} className="text-emerald-400" /> Sarah Amalia</span>
                  <span className="text-slate-500">WFH - Salatiga</span>
                  <span className="text-emerald-400 font-bold">08:02 (In)</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "inventory_gudang":
        return (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-white">Multi-Gudang Live Stock</span>
              <span className="bg-purple-500/10 text-purple-400 text-[9px] px-1.5 py-0.5 rounded font-mono border border-purple-500/20">BARCODE ENABLED</span>
            </div>
            <div className="space-y-2">
              <div className="bg-slate-800/60 p-2.5 rounded border border-slate-700/50 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-mono text-slate-200">Semen Portland 50KG</h4>
                  <p className="text-[10px] text-slate-400">SKU: SEM-PORT-019</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-white block">480 Sak</span>
                  <span className="text-[9px] px-1 bg-emerald-500/10 text-emerald-400 rounded">Safe Stock</span>
                </div>
              </div>
              <div className="bg-slate-800/60 p-2.5 rounded border border-slate-700/50 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-mono text-slate-200">Besi Ulir 12mm</h4>
                  <p className="text-[10px] text-slate-400">SKU: BSF-ULR-1200</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-rose-400 block">15 Batang</span>
                  <span className="text-[9px] px-1 bg-rose-500/15 text-rose-400 rounded">Restock Alert</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "crm_kanban":
        return (
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-slate-800/50 p-2 rounded border border-slate-700/40 space-y-2">
              <span className="text-[9px] font-bold text-purple-400 font-mono block">PROSPEK (3)</span>
              <div className="bg-slate-900/40 p-1.5 rounded border border-slate-700/50 text-[10px] space-y-1">
                <p className="font-semibold text-white">PT Bank Central</p>
                <p className="text-slate-400 text-[9px]">Potential ERP deal</p>
                <div className="flex justify-between text-[8px] text-indigo-400">
                  <span>Rp 450 Juta</span>
                  <span>1h ago</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 p-2 rounded border border-slate-700/40 space-y-2">
              <span className="text-[9px] font-bold text-amber-400 font-mono block">NEGOSIASI (1)</span>
              <div className="bg-slate-900/40 p-1.5 rounded border border-slate-700/50 text-[10px] space-y-1">
                <p className="font-semibold text-white">RSU Bhakti</p>
                <span className="text-[8px] bg-sky-500/20 text-sky-400 px-1 rounded">Telemedicine</span>
                <div className="flex justify-between text-[8px] text-indigo-400">
                  <span>Rp 180 Juta</span>
                  <span>Active</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 p-2 rounded border border-slate-700/40 space-y-2">
              <span className="text-[9px] font-bold text-emerald-400 font-mono block">DEAL WON (12)</span>
              <div className="bg-emerald-950/20 p-1.5 rounded border border-emerald-500/20 text-[10px] space-y-1">
                <p className="font-semibold text-white">Sinar Agung CV</p>
                <p className="text-[8px] text-emerald-400">LRA Account ready</p>
                <div className="flex justify-between text-[8px] text-emerald-400 font-bold">
                  <span>Rp 320 M</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "accounting_ledger":
      case "finance_charts":
      case "reconciliation_match":
      case "efaktur_tax":
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded border border-slate-700 text-xs">
              <div className="flex items-center gap-1.5 text-slate-300">
                <LineChart size={12} className="text-sky-400 animate-pulse" />
                <span>Analisis Keuangan & LRA</span>
              </div>
              <span className="text-emerald-400 font-mono text-[10px]">Matched: 99.4%</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-800/30 p-2.5 rounded border border-slate-700/40 text-center">
                <span className="text-[9px] text-slate-400 font-mono block">REALISASI ANGGARAN</span>
                <span className="text-sm font-bold text-white">Rp 4.12 Miliar</span>
                <div className="w-full bg-slate-700 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div className="bg-sky-500 h-full rounded-full" style={{ width: "78%" }}></div>
                </div>
                <span className="text-[8px] text-slate-500 font-mono mt-1 block">Kuota Sisa 22%</span>
              </div>
              
              <div className="bg-slate-800/30 p-2.5 rounded border border-slate-700/40">
                <span className="text-[9px] text-slate-400 font-mono block">E-FAKTUR STATUS</span>
                <div className="space-y-1 mt-1 font-mono text-[9px]">
                  <div className="flex justify-between text-emerald-400">
                    <span>Faktur Pajak In:</span>
                    <span>Approved</span>
                  </div>
                  <div className="flex justify-between text-sky-400">
                    <span>Faktur Pajak Out:</span>
                    <span>Export CSV</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "clinic_patient":
      case "hospital_suite":
      case "telemed_consult":
        return (
          <div className="space-y-3">
            <div className="bg-slate-800/60 p-2.5 rounded border border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center">
                  <HeartPulse size={12} className="text-teal-400 animate-ping" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">SatuSehat Kemenkes API</h4>
                  <p className="text-[9px] text-slate-400 font-mono text-emerald-400 font-semibold">● Terhubung Langsung</p>
                </div>
              </div>
              <span className="text-[10px] text-teal-400 bg-teal-950/30 px-2 py-0.5 rounded-full font-serif">HL7 V4</span>
            </div>
            
            <div className="bg-slate-800/60 p-2.5 rounded border border-slate-700/50 space-y-2">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-300">Live Telemedicine Session</span>
                <span className="text-slate-500 font-mono">MD-028</span>
              </div>
              <div className="flex gap-2 items-center bg-slate-900/50 p-2 rounded">
                <div className="w-8 h-8 rounded bg-teal-600/20 border border-slate-700 flex items-center justify-center text-[10px] text-teal-300 font-bold font-mono">Dr. H</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white truncate text-slate-100">dr. Hendri Sp.PD</p>
                  <p className="text-[9px] text-slate-400 truncate">Pasien: Ahmad Ridwan (32 th)</p>
                </div>
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        );

      case "booking_payment":
      case "ticketing_seats":
      case "retail_pos":
      case "resto_kitchen":
        return (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <ShoppingBag size={12} className="text-rose-400" />
                <span className="text-xs font-bold text-white">Xendit / Midtrans Pay</span>
              </div>
              <span className="text-[9px] text-emerald-400 font-mono">Secured Token SSL</span>
            </div>
            <div className="bg-slate-800/70 p-2.5 rounded border border-slate-700/50 space-y-2">
              <div className="flex justify-between items-center font-mono text-[9px]">
                <span className="text-slate-400">ORDER-827493-DMC</span>
                <span className="text-amber-400">Verifying VA...</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-white py-1 border-t border-b border-slate-700/50">
                <span>Total Belanja</span>
                <span className="text-rose-400">Rp 1,482,000</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[8px] font-mono">
                <span className="p-1 rounded bg-slate-900/40 text-center text-slate-300">QRIS Mandiri</span>
                <span className="p-1 rounded bg-emerald-950/20 text-center text-emerald-400 font-bold">SUCCESS Pay</span>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-3">
            <div className="bg-slate-800/60 p-2.5 rounded border border-slate-700/50 flex items-center justify-between">
              <span className="text-xs font-bold text-white">Sistem {name}</span>
              <span className="text-[8px] bg-sky-500/20 text-sky-400 px-1 rounded">DMC Standard</span>
            </div>
            <div className="bg-slate-805 p-3 rounded border border-slate-700/50 text-[10px] text-slate-400 space-y-1 bg-slate-800/30">
              <p>● Fitur manajemen multi user berkelayakan tinggi</p>
              <p>● API response ultra cepat &lt; 50ms</p>
              <p>● Enkripsi database AES-256 bits</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`w-full max-w-sm mx-auto rounded-xl overflow-hidden shadow-2xl border border-slate-700/50 ${bgGradient} relative`}>
      {/* Title Bar */}
      <div className="bg-slate-800 px-3 py-2 flex items-center justify-between border-b border-slate-700/50">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
        </div>
        <span className="text-[10px] font-mono text-slate-400 select-none flex items-center gap-1">
          <Database size={8} /> sys_gui_darmawan_corp
        </span>
        <div className="w-4"></div>
      </div>
      
      {/* No gradients or decorative ambient fuzzy glows as per modern flat aesthetic constraints */}
      
      {/* Content wrapper */}
      <div className="p-4 relative z-10">
        {renderLayout()}
      </div>

      {/* Decorative Status Footer */}
      <div className="bg-slate-900 border-t border-slate-800 px-3 py-1.5 flex justify-between items-center text-[9px] font-mono text-slate-500">
        <span className="flex items-center gap-1 font-bold text-emerald-400/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> ONLINE
        </span>
        <span>PT. Darmawan Multi Corp &copy; 2026</span>
      </div>
    </div>
  );
}
