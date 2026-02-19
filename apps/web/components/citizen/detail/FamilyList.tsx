import React from "react";
import { Users, ChevronRight, FileText } from "lucide-react";

export function FamilyList() {
  const members = [
    { name: "Siti Rahmawati", role: "Istri", age: "33 th" },
    { name: "Dimas Kurniawan", role: "Anak", age: "8 th" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-purple-500 h-full">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-purple-50 text-purple-600">
              <Users size={20} />
            </div>
            <h3 className="font-bold text-slate-800 text-lg">Keluarga</h3>
          </div>
          <button className="text-[10px] font-bold text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full hover:bg-purple-100 transition-colors">Lihat KK</button>
        </div>

        <div className="space-y-3">
          {members.map((member, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-purple-200 hover:bg-white hover:shadow-sm transition-all cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">{member.name.substring(0, 2).toUpperCase()}</div>
                <div>
                  <p className="text-sm font-bold text-slate-700">{member.name}</p>
                  <p className="text-[10px] text-slate-500 font-medium uppercase">
                    {member.role} • {member.age}
                  </p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-purple-500 transition-colors" />
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
          <FileText size={14} className="text-slate-400" />
          <span className="text-xs text-slate-500">No. KK:</span>
          <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">3276011234560001</span>
        </div>
      </div>
    </div>
  );
}
