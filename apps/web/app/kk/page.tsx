import Link from "next/link";
import { Search, Filter, Plus, ChevronLeft, ChevronRight } from "lucide-react";

// Import komponen yang baru kita bikin
import { SummaryStats } from "@/components/kk/SummaryStats";
import { FamilyCard } from "@/components/kk/FamilyCard";

export default function KkPage() {
  // Data Mockup Sementara (Biar tampilannya kelihatan)
  const familyData = [
    {
      id: "kk-001",
      headName: "Budi Santoso",
      noKk: "3273101202880001",
      address: "Jl. Merpati No. 4, RT 02/RW 05, Kel. Cigadung, Kota Depok",
      memberCount: 4,
      status: "Terverifikasi" as const,
    },
    {
      id: "kk-002",
      headName: "Ahmad Hidayat",
      noKk: "3273104505900021",
      address: "Gg. Kenari No. 12, RT 01/RW 05, Kel. Cigadung, Kota Depok",
      memberCount: 3,
      status: "Terverifikasi" as const,
    },
    {
      id: "kk-003",
      headName: "Siti Jamilah",
      noKk: "3273115609820005",
      address: "Jl. Cikutra Barat No. 88, RT 03/RW 05, Kota Depok",
      memberCount: 2,
      status: "Perlu Validasi" as const,
    },
    {
      id: "kk-004",
      headName: "Doni Wijaya",
      noKk: "3273100801850003",
      address: "Komp. Bumi Asri Blok C-12, RT 01/RW 06, Kota Depok",
      memberCount: 5,
      status: "Terverifikasi" as const,
    },
    {
      id: "kk-005",
      headName: "Rina Suminar",
      noKk: "3273101903920008",
      address: "Jl. Pahlawan No. 45, RT 04/RW 05, Kota Depok",
      memberCount: 3,
      status: "Terverifikasi" as const,
    },
    {
      id: "kk-006",
      headName: "Yudi Pratama",
      noKk: "3273101111950002",
      address: "Jl. Sadang Serang No. 20, RT 02/RW 06, Kota Depok",
      memberCount: 2,
      status: "Baru" as const,
    },
  ];

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      {/* Header Judul */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Data Kartu Keluarga</h1>
        <p className="text-slate-500 mt-1">Kelola data kartu keluarga warga dengan terstruktur dan rapi.</p>
      </div>

      {/* 1. Summary Cards (The Ultimate Mix - Design 2 UX) */}
      <SummaryStats />

      {/* 2. Action Bar (Search, Filter, Add) */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
        {/* Kolom Pencarian */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Cari Nama Kepala Keluarga, No. KK..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-sm font-medium text-slate-700 placeholder:text-slate-400"
          />
        </div>

        {/* Filter & Tombol Tambah */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all shadow-sm">
            <Filter size={16} /> <span className="hidden sm:inline">Filter</span>
          </button>
          <Link href="/kk/create" className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 shadow-md shadow-emerald-200 transition-all">
            <Plus size={18} strokeWidth={2.5} /> Tambah KK
          </Link>
        </div>
      </div>

      {/* 3. Grid of Cards (The Ultimate Mix - Design 1 UI) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {familyData.map((family) => (
          <FamilyCard key={family.id} {...family} />
        ))}
      </div>

      {/* 4. Pagination (Standar Modern) */}
      <div className="flex items-center justify-center gap-2">
        <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
          <ChevronLeft size={20} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-700 font-bold rounded-lg border border-emerald-200">1</button>
        <button className="w-10 h-10 flex items-center justify-center bg-white text-slate-600 font-medium rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm">2</button>
        <button className="w-10 h-10 flex items-center justify-center bg-white text-slate-600 font-medium rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm">3</button>
        <span className="text-slate-400 px-2">...</span>
        <button className="w-10 h-10 flex items-center justify-center bg-white text-slate-600 font-medium rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm">8</button>
        <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
