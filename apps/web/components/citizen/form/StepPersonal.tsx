import React from "react";
import { User, Calendar, CreditCard, Briefcase, MapPin, UserCheck, UserX } from "lucide-react";

export function StepPersonal() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Form */}
      <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 mb-6 flex items-start gap-3">
        <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
          <UserCheck size={20} />
        </div>
        <div>
          <h3 className="font-bold text-emerald-900">Informasi Pribadi</h3>
          <p className="text-xs text-emerald-700/80">Lengkapi data identitas warga baru sesuai KTP/KK.</p>
        </div>
      </div>

      {/* Row 1: NIK & Nama */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            Nomor Induk Kependudukan (NIK) <span className="text-rose-500">*</span>
          </label>
          <div className="relative group">
            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Contoh: 327601..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-300"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            Nama Lengkap <span className="text-rose-500">*</span>
          </label>
          <div className="relative group">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Sesuai KTP"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-300"
            />
          </div>
        </div>
      </div>

      {/* Row 2: TTL */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Tempat Lahir</label>
          <div className="relative group">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Kota Kelahiran"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-300"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            Tanggal Lahir <span className="text-rose-500">*</span>
          </label>
          <div className="relative group">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input
              type="date"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-300"
            />
          </div>
        </div>
      </div>

      {/* Row 3: Jenis Kelamin (SELECTABLE CARDS) */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
          Jenis Kelamin <span className="text-rose-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-4">
          {/* Card Laki-laki (Active Example) */}
          <div className="cursor-pointer relative overflow-hidden rounded-xl border-2 border-emerald-500 bg-emerald-50/30 p-4 flex items-center gap-3 hover:bg-emerald-50 transition-all">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-900">Laki-laki</p>
              <p className="text-[10px] text-emerald-600">Pria</p>
            </div>
            {/* Active Check */}
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500"></div>
          </div>

          {/* Card Perempuan (Inactive Example) */}
          <div className="cursor-pointer relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3 hover:border-emerald-300 hover:shadow-md transition-all opacity-70 hover:opacity-100">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700">Perempuan</p>
              <p className="text-[10px] text-slate-400">Wanita</p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Status & Pekerjaan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Status Kependudukan (Selectable Cards Mini) */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Status Warga</label>
          <div className="grid grid-cols-2 gap-3">
            {/* Tetap */}
            <div className="cursor-pointer rounded-xl border border-slate-200 p-3 flex flex-col items-center justify-center gap-1 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-center">
              <UserCheck size={18} className="text-slate-400" />
              <span className="text-xs font-bold text-slate-600">Tetap</span>
            </div>
            {/* Kost/Kontrak */}
            <div className="cursor-pointer rounded-xl border border-slate-200 p-3 flex flex-col items-center justify-center gap-1 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-center">
              <UserX size={18} className="text-slate-400" />
              <span className="text-xs font-bold text-slate-600">Non-Tetap</span>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Pekerjaan</label>
          <div className="relative group">
            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Contoh: Karyawan Swasta"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all font-medium text-slate-700 placeholder:text-slate-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
