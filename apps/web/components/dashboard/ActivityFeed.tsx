// apps/web/components/dashboard/ActivityFeed.tsx
import { Scroll, UserPlus, Trash2, Banknote } from "lucide-react";

const activities = [
  {
    id: 1,
    title: "Warga Baru Terdaftar",
    desc: "Bagas menambahkan 'Siti Aminah' ke KK-001",
    time: "2 menit lalu",
    icon: UserPlus,
    color: "text-blue-500 bg-blue-100",
  },
  {
    id: 2,
    title: "Iuran Sampah Masuk",
    desc: "Diterima Rp 50.000 dari Blok A1/4",
    time: "1 jam lalu",
    icon: Banknote,
    color: "text-emerald-500 bg-emerald-100",
  },
  {
    id: 3,
    title: "Laporan Dihapus",
    desc: "Laporan #LP-202 sembunyikan oleh Admin",
    time: "3 jam lalu",
    icon: Trash2,
    color: "text-rose-500 bg-rose-100",
  },
  {
    id: 4,
    title: "Surat Pengantar",
    desc: "Dicetak untuk keperluan KTP a.n Budi",
    time: "Yesterday",
    icon: Scroll,
    color: "text-amber-500 bg-amber-100",
  },
];

function ActivityFeed() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-800">Aktivitas Terbaru</h3>
        <button className="text-xs text-blue-600 hover:underline">Lihat Semua</button>
      </div>
      <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:h-full before:w-0.5 before:bg-slate-100">
        {activities.map((item) => (
          <div key={item.id} className="relative flex gap-4">
            <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${item.color} ring-4 ring-white`}>
              <item.icon size={14} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">{item.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
              <p className="text-[10px] text-slate-400 mt-1 font-mono">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityFeed;
