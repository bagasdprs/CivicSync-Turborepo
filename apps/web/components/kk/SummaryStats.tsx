import { FolderOpen, ShieldCheck, AlertCircle, Sparkles, TrendingUp, AlertTriangle } from "lucide-react";

export function SummaryStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Card 1: Total */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
          <FolderOpen size={64} />
        </div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total KK</p>
            <h2 className="text-3xl font-bold text-slate-800 mt-1">1,240</h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center border border-slate-100">
            <FolderOpen size={20} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded-md">
          <TrendingUp size={14} /> <span>+2.5% bln ini</span>
        </div>
      </div>

      {/* Card 2: Terverifikasi */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
          <ShieldCheck size={64} />
        </div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Terverifikasi</p>
            <h2 className="text-3xl font-bold text-slate-800 mt-1">1,150</h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
            <ShieldCheck size={20} />
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 92% dari total
        </div>
      </div>

      {/* Card 3: Perlu Validasi */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
          <AlertCircle size={64} />
        </div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Perlu Validasi</p>
            <h2 className="text-3xl font-bold text-slate-800 mt-1">45</h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
            <AlertCircle size={20} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-100 w-fit px-2 py-1 rounded-md">
          <AlertTriangle size={14} /> <span>Action needed</span>
        </div>
      </div>

      {/* Card 4: Baru */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
          <Sparkles size={64} />
        </div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">KK Baru</p>
            <h2 className="text-3xl font-bold text-slate-800 mt-1">12</h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
            <Sparkles size={20} />
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span> Minggu ini
        </div>
      </div>
    </div>
  );
}
