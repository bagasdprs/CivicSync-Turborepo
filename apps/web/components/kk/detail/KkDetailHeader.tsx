import Link from "next/link";
import { Printer, Edit, CheckCircle2, Copy } from "lucide-react";

interface KkDetailHeaderProps {
  id: string;
  headName: string;
  noKk: string;
}

export function KkDetailHeader({ id, headName, noKk }: KkDetailHeaderProps) {
  return (
    <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-6 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
      {/* Aksen Garis Hijau di atas */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-emerald-500"></div>

      <div className="flex items-center gap-5">
        {/* Avatar Inisial Besar */}
        <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-xl font-bold text-slate-700 shadow-sm relative">
          {headName.substring(0, 2).toUpperCase()}
          <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 border-2 border-white">
            <CheckCircle2 size={14} />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-slate-800">{headName}</h1>
            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full text-[10px] font-bold tracking-wider uppercase">Kepala Keluarga</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400 font-medium uppercase tracking-wider text-xs">NO. KK</span>
            <span className="font-mono font-bold text-slate-700 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{noKk}</span>
            <button className="text-slate-400 hover:text-emerald-600 transition-colors" title="Salin No KK">
              <Copy size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
          <Printer size={16} /> Cetak KK
        </button>
        <Link href={`/kk/edit/${id}`} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 border border-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-sm shadow-emerald-200">
          <Edit size={16} /> Edit Data
        </Link>
      </div>
    </div>
  );
}
