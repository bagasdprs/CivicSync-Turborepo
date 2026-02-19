import React, { useState } from "react";
import { MapPin, Home, Building, Flag, CheckCircle2 } from "lucide-react";

export function StepAddress() {
  const [isSameAddress, setIsSameAddress] = useState(true);

  // State baru buat nyimpen pilihan status biar bisa dikasih centang
  const [selectedStatus, setSelectedStatus] = useState("Milik Sendiri");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* --- SECTION 1: ALAMAT DOMISILI --- */}
      <div className="space-y-4">
        <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-start gap-3">
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
            <MapPin size={20} />
          </div>
          <div>
            <h3 className="font-bold text-emerald-900">Alamat Domisili</h3>
            <p className="text-xs text-emerald-700/80">Lokasi tempat tinggal saat ini (Wajib diisi lengkap).</p>
          </div>
        </div>

        {/* Alamat Lengkap */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            Alamat Lengkap <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            placeholder="Nama Jalan, Gang, Nomor Rumah, dll."
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-300 resize-none"
          />
        </div>

        {/* Grid Wilayah (RT/RW, Desa, Kec) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
              RT <span className="text-rose-500">*</span>
            </label>
            <input type="text" placeholder="001" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all font-medium text-slate-700" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
              RW <span className="text-rose-500">*</span>
            </label>
            <input type="text" placeholder="005" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all font-medium text-slate-700" />
          </div>
          <div className="space-y-1.5 col-span-2">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Kode Pos</label>
            <input type="text" placeholder="16415" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all font-medium text-slate-700" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
              Kelurahan / Desa <span className="text-rose-500">*</span>
            </label>
            <input type="text" placeholder="Contoh: Sukamaju" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all font-medium text-slate-700" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
              Kecamatan <span className="text-rose-500">*</span>
            </label>
            <input type="text" placeholder="Contoh: Cilodong" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all font-medium text-slate-700" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
              Kabupaten / Kota <span className="text-rose-500">*</span>
            </label>
            <input type="text" placeholder="Contoh: Depok" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all font-medium text-slate-700" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
              Provinsi <span className="text-rose-500">*</span>
            </label>
            <input type="text" placeholder="Contoh: Jawa Barat" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all font-medium text-slate-700" />
          </div>
        </div>

        {/* Status Tempat Tinggal (Selectable Cards dengan Icon Building & CheckCircle2) */}
        <div className="space-y-2 pt-2">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Status Tempat Tinggal</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {["Milik Sendiri", "Sewa / Kontrak", "Menumpang", "Dinas"].map((status) => {
              // Logic Icon: Kalau Sewa/Dinas pakai Building, sisanya Home
              const isBuildingType = status === "Sewa / Kontrak" || status === "Dinas";
              const Icon = isBuildingType ? Building : Home;

              // Logic Active State
              const isSelected = selectedStatus === status;

              return (
                <div
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`cursor-pointer relative rounded-xl border p-3 flex flex-col items-center justify-center gap-1 transition-all text-center group ${
                    isSelected ? "border-emerald-500 bg-emerald-50/50 shadow-sm" : "border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/20"
                  }`}
                >
                  {/* Indikator Centang (CheckCircle2 dipakai disini!) */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 text-emerald-500">
                      <CheckCircle2 size={14} />
                    </div>
                  )}

                  <Icon size={18} className={`transition-colors ${isSelected ? "text-emerald-600" : "text-slate-400 group-hover:text-emerald-500"}`} />
                  <span className={`text-xs font-bold transition-colors ${isSelected ? "text-emerald-800" : "text-slate-600 group-hover:text-emerald-700"}`}>{status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* --- SECTION 2: ALAMAT KTP --- */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
              {/* Flag dipakai disini */}
              <Flag size={16} />
            </div>
            <h3 className="font-bold text-slate-700">Alamat KTP</h3>
          </div>

          {/* TOGGLE SWITCH */}
          <label className="flex items-center gap-3 cursor-pointer group">
            <span className="text-xs font-bold text-slate-500 group-hover:text-slate-700 transition-colors">Sama dengan Domisili?</span>
            <div className="relative">
              <input type="checkbox" className="sr-only" checked={isSameAddress} onChange={() => setIsSameAddress(!isSameAddress)} />
              <div className={`w-11 h-6 rounded-full transition-colors duration-300 ${isSameAddress ? "bg-emerald-500" : "bg-slate-300"}`}></div>
              <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 ${isSameAddress ? "translate-x-5" : "translate-x-0"}`}></div>
            </div>
          </label>
        </div>

        {/* Form KTP (Hidden if same address) */}
        <div className={`space-y-4 overflow-hidden transition-all duration-500 ${isSameAddress ? "max-h-0 opacity-0" : "max-h-125 opacity-100"}`}>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Alamat Lengkap Sesuai KTP <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={2}
                placeholder="Alamat lengkap sesuai yang tertera di KTP..."
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 transition-all font-medium text-slate-700 resize-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
