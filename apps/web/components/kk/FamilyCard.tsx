import Link from "next/link";
import { CreditCard, MapPin, Users, ArrowRight, MoreVertical, Eye, Pencil, Trash2 } from "lucide-react";

// Tipe Data untuk Props
interface FamilyCardProps {
  id: string;
  headName: string;
  noKk: string;
  address: string;
  memberCount: number;
  status: "Terverifikasi" | "Perlu Validasi" | "Baru";
}

export function FamilyCard({ id, headName, noKk, address, memberCount, status }: FamilyCardProps) {
  // Logic Warna Berdasarkan Status
  const statusStyles = {
    Terverifikasi: "text-emerald-700 bg-emerald-100 border-emerald-200",
    "Perlu Validasi": "text-amber-700 bg-amber-100 border-amber-200",
    Baru: "text-blue-700 bg-blue-100 border-blue-200",
  };

  const borderTopStyles = {
    Terverifikasi: "border-t-emerald-500",
    "Perlu Validasi": "border-t-amber-500",
    Baru: "border-t-blue-500",
  };

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 border-t-4 ${borderTopStyles[status]} overflow-hidden flex flex-col h-full`}>
      <div className="p-5 flex-1 space-y-4">
        {/* Header: Nama & Opsi */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-slate-800 text-lg truncate">{headName}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusStyles[status]}`}>{status}</span>
            </div>
          </div>
          {/* Wrapper Dropdown dengan class "group" */}
          <div className="relative group">
            <button className="text-slate-400 hover:text-emerald-600 bg-transparent hover:bg-emerald-50 rounded-lg transition-colors p-1" title="Opsi Lain">
              <MoreVertical size={16} />
            </button>

            {/* Dropdown Menu (Muncul smooth saat tombol di-hover) */}
            <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-xl shadow-lg shadow-slate-200/50 border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20 flex flex-col py-1.5 scale-95 group-hover:scale-100 origin-top-right">
              {/* Opsi: View Details */}
              <Link href={`/kk/${id}`} className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors">
                <Eye size={14} /> Lihat Detail
              </Link>

              {/* Opsi: Edit */}
              <Link href={`/kk/edit/${id}`} className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-amber-600 hover:bg-amber-50 transition-colors">
                <Pencil size={14} /> Edit Data
              </Link>

              {/* Garis Pemisah */}
              <div className="h-px bg-slate-100 my-1 w-full"></div>

              {/* Opsi: Delete (Warna Merah) */}
              <button className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors w-full text-left">
                <Trash2 size={14} /> Hapus Data
              </button>
            </div>
          </div>
        </div>

        {/* Informasi Utama */}
        <div className="space-y-2.5">
          <div className="flex items-start gap-2 text-sm">
            <CreditCard size={16} className="text-slate-400 mt-0.5 shrink-0" />
            <div className="overflow-hidden">
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">No. KK</p>
              <p className="font-mono font-bold text-slate-700 truncate tracking-wide">{noKk}</p>
            </div>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <MapPin size={16} className="text-slate-400 mt-0.5 shrink-0" />
            <div className="overflow-hidden">
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Alamat</p>
              <p className="font-medium text-slate-600 text-xs line-clamp-2 leading-relaxed">{address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer: Jumlah Anggota & Tombol Detail */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg shadow-sm">
          <Users size={14} className="text-emerald-600" />
          <span className="text-xs font-bold text-emerald-700">{memberCount} Anggota</span>
        </div>
        <Link href={`/kk/${id}`} className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-600 transition-colors group">
          Lihat Detail <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
