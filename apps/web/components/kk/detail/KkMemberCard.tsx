import Image from "next/image"; // 👈 1. Import komponen Image bawaan Next.js
import { User } from "lucide-react";

interface KkMemberCardProps {
  name: string;
  nik: string;
  relation: "Kepala Keluarga" | "Istri" | "Anak" | "Lainnya";
  gender: string;
  birthPlace: string;
  birthDate: string;
  religion: string;
  occupation: string;
  imageUrl?: string;
}

export function KkMemberCard({ name, nik, relation, gender, birthPlace, birthDate, religion, occupation, imageUrl }: KkMemberCardProps) {
  // Logic warna badge hubungan keluarga
  const relationStyles = {
    "Kepala Keluarga": "bg-emerald-50 text-emerald-700 border-emerald-200",
    Istri: "bg-purple-50 text-purple-700 border-purple-200",
    Anak: "bg-blue-50 text-blue-700 border-blue-200",
    Lainnya: "bg-slate-50 text-slate-700 border-slate-200",
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:border-emerald-300 hover:shadow-md transition-all">
      {/* Header Card (Foto & Nama) */}
      <div className="flex items-start gap-4 mb-5">
        {/* 2. Tambahkan class 'relative' di div ini biar Next Image tau batas ukurannya */}
        <div className="relative w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0 overflow-hidden">
          {imageUrl ? (
            /* 3. Ganti <img> jadi <Image /> dengan properti fill dan sizes */
            <Image src={imageUrl} alt={name} fill className="object-cover" sizes="48px" />
          ) : (
            <User size={24} />
          )}
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
            <h3 className="text-sm font-bold text-slate-800 truncate">{name}</h3>
            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border w-fit ${relationStyles[relation]}`}>{relation}</span>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            NIK: <span className="font-mono text-slate-600">{nik}</span>
          </p>
        </div>
      </div>

      {/* Grid Data Anggota */}
      <div className="grid grid-cols-2 gap-y-4 gap-x-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
        <div>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Jenis Kelamin</p>
          <p className="text-xs font-bold text-slate-700">{gender}</p>
        </div>
        <div>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">TTL</p>
          <p className="text-xs font-bold text-slate-700 truncate">
            {birthPlace}, {birthDate}
          </p>
        </div>
        <div>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Agama</p>
          <p className="text-xs font-bold text-slate-700">{religion}</p>
        </div>
        <div>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Pekerjaan</p>
          <p className="text-xs font-bold text-slate-700 truncate" title={occupation}>
            {occupation}
          </p>
        </div>
      </div>
    </div>
  );
}
