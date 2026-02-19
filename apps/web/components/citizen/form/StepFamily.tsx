import React from "react";
import { Users, UploadCloud, FileText, Plus, X } from "lucide-react";

export function StepFamily() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* --- SECTION 1: ANGGOTA KELUARGA --- */}
      <div className="space-y-4">
        <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Users size={20} />
            </div>
            <div>
              <h3 className="font-bold text-emerald-900">Anggota Keluarga</h3>
              <p className="text-xs text-emerald-700/80">Daftar anggota keluarga dalam satu KK.</p>
            </div>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-emerald-200 text-emerald-700 text-xs font-bold rounded-lg hover:bg-emerald-50 transition-colors shadow-sm">
            <Plus size={14} /> Tambah
          </button>
        </div>

        {/* List Anggota Keluarga (Mockup Data) */}
        <div className="space-y-3">
          {/* Kepala Keluarga (Otomatis dari Step 1) */}
          <div className="flex items-center justify-between p-3 bg-emerald-50/30 border border-emerald-100 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">AS</div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Ahmad Supriyadi <span className="px-2 py-0.5 ml-2 bg-emerald-100 text-emerald-700 text-[10px] rounded-full">KEPALA KELUARGA</span>
                </p>
                <p className="text-xs text-slate-500">NIK: 3276012410880001</p>
              </div>
            </div>
          </div>

          {/* Istri (Contoh Tambahan) */}
          <div className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl group hover:border-emerald-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xs">SR</div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Siti Rahmawati <span className="px-2 py-0.5 ml-2 bg-slate-100 text-slate-500 text-[10px] rounded-full">ISTRI</span>
                </p>
                <p className="text-xs text-slate-500">NIK: 3276015566778899</p>
              </div>
            </div>
            <button className="text-slate-300 hover:text-rose-500 p-2 transition-colors">
              <X size={18} />
            </button>
          </div>
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* --- SECTION 2: UPLOAD DOKUMEN --- */}
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <FileText size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Dokumen Pendukung</h3>
            <p className="text-xs text-slate-500">Upload scan KTP & Kartu Keluarga (Format PDF/JPG, Max 2MB).</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Upload KTP */}
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-emerald-400 hover:bg-emerald-50/10 transition-all cursor-pointer group bg-slate-50/50">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
              <UploadCloud size={24} className="text-slate-400 group-hover:text-emerald-500" />
            </div>
            <p className="text-sm font-bold text-slate-700">Scan KTP</p>
            <p className="text-xs text-slate-400 mt-1">Klik untuk upload atau drag file</p>
          </div>

          {/* Upload KK */}
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-emerald-400 hover:bg-emerald-50/10 transition-all cursor-pointer group bg-slate-50/50">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
              <UploadCloud size={24} className="text-slate-400 group-hover:text-emerald-500" />
            </div>
            <p className="text-sm font-bold text-slate-700">Scan Kartu Keluarga</p>
            <p className="text-xs text-slate-400 mt-1">Klik untuk upload atau drag file</p>
          </div>
        </div>
      </div>
    </div>
  );
}
