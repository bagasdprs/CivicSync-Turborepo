"use client";

import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { ReactNode } from "react";

// Data dummy grafik
const data = [{ value: 40 }, { value: 30 }, { value: 45 }, { value: 80 }, { value: 55 }, { value: 90 }, { value: 100 }];

interface StatCardProps {
  title: string;
  value: string;
  subValue: string;
  trend: "up" | "down";
  trendValue: string;
  icon: ReactNode;
  color: string;
}

export function StatCard({ title, value, subValue, trend, trendValue, icon, color }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        </div>
        {/* Container Icon */}
        <div className="p-3 rounded-xl bg-opacity-10 flex items-center justify-center" style={{ backgroundColor: `${color}20`, color: color }}>
          {/* Render Icon langsung di sini */}
          {icon}
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className={`flex items-center text-xs font-bold px-2 py-0.5 rounded-full ${trend === "up" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
          {trend === "up" ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {trendValue}
        </span>
        <span className="text-xs text-slate-400">{subValue}</span>
      </div>

      {/* --- BAGIAN INI YANG DIUBAH --- */}
      {/* Mini Chart Full Width */}
      <div className="absolute bottom-0 left-0 w-full h-14 opacity-15 group-hover:opacity-30 transition-opacity overflow-hidden rounded-b-2xl">
        <ResponsiveContainer width="100%" height="100%">
          {/* Tambahkan margin={0} di sini */}
          <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <Area type="monotone" dataKey="value" stroke={color} fill={color} strokeWidth={2} fillOpacity={0.6} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      {/* --- SAMPAI SINI --- */}
    </div>
  );
}
