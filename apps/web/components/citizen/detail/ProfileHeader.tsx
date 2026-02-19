"use client";

import React from "react";
import { Edit, Printer, Trash2, User, Briefcase, MapPin, Calendar, UserCheck } from "lucide-react";

export function ProfileHeader() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-8 overflow-hidden">
      <div className="h-36 bg-linear-to-br from-emerald-100/80 via-teal-50/50 to-white relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-bl from-emerald-200/20 to-transparent rounded-bl-full pointer-events-none"></div>

        <div className="absolute top-6 right-6 flex gap-2 z-10">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-white/60 backdrop-blur-md border border-white/50 text-slate-600 rounded-lg text-xs font-bold hover:bg-white hover:text-emerald-700 transition-all shadow-sm">
            <Printer size={14} /> Cetak
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-white/60 backdrop-blur-md border border-white/50 text-slate-600 rounded-lg text-xs font-bold hover:bg-white hover:text-emerald-700 transition-all shadow-sm">
            <Edit size={14} /> Ubah
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-rose-50/60 backdrop-blur-md border border-rose-100/50 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-100 transition-all shadow-sm">
            <Trash2 size={14} /> Hapus
          </button>
        </div>
      </div>

      <div className="px-8 pb-8">
        <div className="flex flex-col md:flex-row gap-6 items-start -mt-14">
          {/* Avatar Bulat Besar */}
          <div className="relative z-10">
            <div className="w-32 h-32 rounded-full bg-white p-1.5 shadow-xl shadow-emerald-900/5">
              <div className="w-full h-full rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-slate-300 overflow-hidden">
                {/* Ganti User Icon dengan Image nanti kalau sudah ada foto */}
                <User size={64} strokeWidth={1.5} />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 bg-emerald-500 text-white p-1.5 rounded-full border-4 border-white shadow-sm" title="Verified Citizen">
              <UserCheck size={16} />
            </div>
          </div>

          {/* Info Utama */}
          <div className="flex-1 pt-16 md:pt-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-3xl font-bold text-slate-900">Ahmad Supriyadi</h1>
                  <span className="px-3 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider rounded-full border border-emerald-200">Warga Tetap</span>
                </div>
                <p className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                  <Briefcase size={14} /> <span>Karyawan Swasta</span>
                  <span className="text-slate-300">•</span>
                  <span className="font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">NIK: 3276012410880001</span>
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Jenis Kelamin</p>
                <p className="font-bold text-slate-700">Laki-laki</p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 flex items-center gap-1">
                  <Calendar size={10} /> Usia
                </p>
                <p className="font-bold text-slate-700">35 Tahun</p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Agama</p>
                <p className="font-bold text-slate-700">Islam</p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1 flex items-center gap-1">
                  <MapPin size={10} /> Domisili
                </p>
                <p className="font-bold text-slate-700 truncate">Blok A4 / No. 12</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
