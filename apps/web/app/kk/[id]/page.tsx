import Link from "next/link";
import { ChevronLeft, Users, Plus } from "lucide-react";

// Import 3 Komponen yang baru kita buat
import { KkDetailHeader } from "@/components/kk/detail/KkDetailHeader";
import { KkDomisiliCard } from "@/components/kk/detail/KkDomisiliCard";
import { KkMemberCard } from "@/components/kk/detail/KkMemberCard";

export default async function KkDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Mockup Data Anggota Keluarga
  const members = [
    {
      name: "Budi Santoso",
      nik: "3273101202880001",
      relation: "Kepala Keluarga" as const,
      gender: "Laki-laki",
      birthPlace: "Bandung",
      birthDate: "12 Feb 1980",
      religion: "Islam",
      occupation: "Wiraswasta",
      // imageUrl: "link-foto-budi.jpg" // Bisa di-uncomment kalau ada foto asli
    },
    {
      name: "Linda Sari",
      nik: "3273105506820002",
      relation: "Istri" as const,
      gender: "Perempuan",
      birthPlace: "Cimahi",
      birthDate: "05 Jun 1982",
      religion: "Islam",
      occupation: "Mengurus Rumah Tangga",
    },
    {
      name: "Rizky Santoso",
      nik: "3273101509050001",
      relation: "Anak" as const,
      gender: "Laki-laki",
      birthPlace: "Bandung",
      birthDate: "15 Sep 2005",
      religion: "Islam",
      occupation: "Pelajar/Mahasiswa",
    },
    {
      name: "Anita Santoso",
      nik: "3273102211080003",
      relation: "Anak" as const,
      gender: "Perempuan",
      birthPlace: "Bandung",
      birthDate: "22 Nov 2008",
      religion: "Islam",
      occupation: "Pelajar",
    },
  ];

  return (
    <div className="p-6 md:p-8 pb-32 max-w-7xl mx-auto">
      {/* Tombol Kembali */}
      <div className="mb-6">
        <Link href="/kk" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors">
          <ChevronLeft size={16} /> Kembali ke Data KK
        </Link>
      </div>

      {/* 1. Header (Full Width) */}
      <KkDetailHeader id={id} headName="Budi Santoso" noKk="3273101202880001" />

      {/* Grid Layout: Kiri (Alamat 1 Kolom) & Kanan (Anggota Keluarga 2 Kolom) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 2. Kiri: Domisili (Lebar 4 dari 12 kolom) */}
        <div className="lg:col-span-4">
          <KkDomisiliCard />
        </div>

        {/* 3. Kanan: Daftar Anggota (Lebar 8 dari 12 kolom) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Header Section Anggota */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                <Users size={20} />
              </div>
              <h2 className="text-lg font-bold text-slate-800">Anggota Keluarga</h2>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs font-bold rounded-full">{members.length} Orang</span>
            </div>

            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-emerald-200 text-emerald-700 text-xs font-bold rounded-lg hover:bg-emerald-50 transition-colors shadow-sm">
              <Plus size={14} /> Tambah Anggota
            </button>
          </div>

          {/* Grid Card Anggota Keluarga (2 Kolom di Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {members.map((member, index) => (
              <KkMemberCard key={index} {...member} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
