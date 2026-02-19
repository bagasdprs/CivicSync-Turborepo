import { prisma } from "@repo/database";
import { Users, CreditCard, ShieldCheck, Search, Bell } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import MapWidget from "@/components/dashboard/MapWidget";

export default async function Page() {
  // 1. Fetch Data Real dari Database
  const usersCount = await prisma.user.count();
  const residentCount = await prisma.warga.count();

  // Ambil 5 warga terakhir buat tabel
  const residentList = await prisma.warga.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 min-h-screen bg-slate-50/50">
      {/* --- HEADER SECTION --- */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500">
            Selamat datang, Admin! Sistem dikelola oleh <span className="font-bold text-slate-700">{usersCount} Pengurus</span>.
          </p>
        </div>

        {/* Search Bar & Notif */}
        <div className="flex items-center gap-4 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Cari warga..." className="pl-10 pr-4 py-2 bg-transparent outline-none text-sm w-64 text-slate-700 placeholder:text-slate-400" />
          </div>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>
          <button className="p-2 hover:bg-slate-100 rounded-lg relative text-slate-500 transition-colors">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
          </button>
        </div>
      </header>

      {/* --- MAIN GRID CONTENT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* KOLOM KIRI (Lebar 8 kolom) - Isi: StatCards & Tabel */}
        <div className="lg:col-span-8 space-y-8">
          {/* 1. Baris Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard title="Total Warga" value={residentCount.toString()} subValue="Jiwa" trend="up" trendValue="+12%" icon={<Users size={24} />} color="#10b981" />
            <StatCard title="Kas RT 005" value="Rp 15.2jt" subValue="Saldo Akhir" trend="up" trendValue="+4.5%" icon={<CreditCard size={24} />} color="#3b82f6" />
            <StatCard title="Pengurus Aktif" value={usersCount.toString()} subValue="Admin & Ketua" trend="down" trendValue="Stable" icon={<ShieldCheck size={24} />} color="#f59e0b" />
          </div>

          {/* 2. Tabel Warga Terbaru */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-slate-800">Warga Baru Terdaftar</h3>
              <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-4 py-2 rounded-lg transition-colors">+ Tambah Warga</button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    <th className="pb-3 pl-2">Nama Lengkap</th>
                    <th className="pb-3">NIK</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right pr-2">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {residentList.map((warga) => (
                    <tr key={warga.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-4 pl-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">{warga.nama.substring(0, 2).toUpperCase()}</div>
                          <div>
                            <p className="font-medium text-slate-700 text-sm">{warga.nama}</p>
                            <p className="text-xs text-slate-400">Warga RT 005</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm font-mono text-slate-500">{warga.nik}</td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${warga.status === "TETAP" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{warga.status}</span>
                      </td>
                      <td className="py-4 text-right pr-2">
                        <button className="text-slate-400 hover:text-blue-600 text-sm">Detail</button>
                      </td>
                    </tr>
                  ))}
                  {residentList.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-slate-400">
                        Belum ada data warga
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN (Lebar 4 kolom) - Isi: Widget Map & Activity */}
        <div className="lg:col-span-4 space-y-8">
          {/* Widget 1: Peta (Di sini ActivityFeed & MapWidget akhirnya dipanggil!) */}
          <MapWidget />

          {/* Widget 2: Log Aktivitas */}
          <div className="h-125 ">
            <ActivityFeed />
          </div>
        </div>
      </div>
    </div>
  );
}
