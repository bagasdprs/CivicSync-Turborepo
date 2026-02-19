"use client";

import React from "react";
import { Users, Home, Briefcase, UserCheck } from "lucide-react";

interface CitizenStatsProps {
  total: number;
  stay: number;
  immigrant: number;
  man: number;
  woman: number;
}

function CitizenStats({ total, stay, immigrant, man, woman }: CitizenStatsProps) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {/* Card 1: Total Warga */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Total Warga</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">{total}</h3>
            <div className="flex gap-1 mt-2">
              <div className="h-1.5 w-full bg-emerald-500 rounded-full"></div>
            </div>
          </div>
          <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600">
            <Users size={24} />
          </div>
        </div>

        {/* Card 2: Warga Tetap */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Warga Tetap</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">{stay}</h3>
            <p className="text-xs text-emerald-600 mt-2 font-medium">+2 bulan ini</p>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
            <Home size={24} />
          </div>
        </div>

        {/* Card 3: Pendatang */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Pendatang / Kost</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">{immigrant}</h3>
            <p className="text-xs text-slate-400 mt-2">37% Populasi</p>
          </div>
          <div className="bg-amber-50 p-3 rounded-xl text-amber-600">
            <Briefcase size={24} />
          </div>
        </div>

        {/* Card 4: Gender Ratio */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Gender Ratio</p>
            <UserCheck size={18} className="text-slate-400" />
          </div>
          <div className="flex justify-between items-end">
            <div>
              <span className="text-xl font-bold text-slate-800">{man}</span>
              <span className="text-xs text-slate-400 ml-1">Pria</span>
            </div>
            <div className="h-8 w-px bg-slate-100"></div>
            <div className="text-right">
              <span className="text-xl font-bold text-slate-800">{woman}</span>
              <span className="text-xs text-slate-400 ml-1">Wanita</span>
            </div>
          </div>
          {/* Visual Bar */}
          <div className="flex w-full h-2 mt-3 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full" style={{ width: `${(man / total) * 100}%` }}></div>
            <div className="bg-pink-400 h-full" style={{ width: `${(woman / total) * 100}%` }}></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CitizenStats;
