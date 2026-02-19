import Link from "next/link";
import { ArrowLeft, Home, Phone, ShieldAlert, FileText, Download, Plus } from "lucide-react";
import { ProfileHeader } from "@/components/citizen/detail/ProfileHeader";
import { InfoCard, InfoItem } from "@/components/citizen/detail/InfoCard";
import { FamilyList } from "@/components/citizen/detail/FamilyList";

export default async function CitizenDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      {/* Breadcrumb Simple */}
      <div className="flex items-center gap-4 mb-6">
        <Link href="/citizen" className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-all shadow-sm">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Detail Profil</h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">ID: {id}</p>
        </div>
      </div>

      {/* 1. Header Besar */}
      <ProfileHeader />

      {/* 2. Grid Content Layout (Flat Structure) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {/* === ITEM 1: TEMPAT TINGGAL (Orange - Lebar 2 Kolom) === */}
        <div className="lg:col-span-2">
          <InfoCard title="Informasi Tempat Tinggal" icon={Home} variant="orange">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Domisili */}
              <div className="bg-orange-50/50 p-5 rounded-xl border border-orange-100 border-dashed">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  <p className="text-[10px] font-bold text-orange-600 uppercase tracking-wide">Alamat Domisili</p>
                </div>
                <p className="text-base font-bold text-slate-900 leading-relaxed">Perumahan Grand City, Blok A4 / No. 12</p>
                <p className="text-sm text-slate-500 mt-1">RT 005 / RW 02, Kel. Sukamaju, Kec. Cilodong, Kota Depok</p>
              </div>
              {/* KTP */}
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 border-dashed flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-600 uppercase">Sama</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Alamat KTP</p>
                </div>
                <p className="text-sm text-slate-500 mt-2">Alamat KTP terdaftar sama dengan alamat domisili saat ini.</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
              <InfoItem label="Status Rumah" value="Milik Sendiri" />
              <InfoItem label="Sejak" value="Tahun 2015" />
              <InfoItem label="Kendaraan" value="1 Mobil, 2 Motor" />
            </div>
          </InfoCard>
        </div>

        {/* === ITEM 2: KONTAK PRIBADI (Biru - Lebar 1 Kolom) === */}
        {/* Posisinya akan otomatis di Kanan Atas */}
        <div className="lg:col-span-1 h-full">
          <InfoCard title="Kontak Pribadi" icon={Phone} variant="blue">
            <div className="space-y-5">
              <div className="flex items-start justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Telepon / WA</p>
                  <p className="text-sm font-bold text-slate-800 tracking-wide">+62 812-3456-7890</p>
                </div>
                <button className="text-blue-600 hover:text-blue-700">
                  <Phone size={16} />
                </button>
              </div>
              <div className="flex items-start justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="overflow-hidden">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Email</p>
                  <p className="text-sm font-bold text-slate-800 truncate">ahmad.supri@example.com</p>
                </div>
              </div>
            </div>
          </InfoCard>
        </div>

        {/* --- BARIS KE-2 (Otomatis turun ke bawah) --- */}

        {/* === ITEM 3: KELUARGA (Ungu - Lebar 1 Kolom) === */}
        <div className="lg:col-span-1">
          <FamilyList />
        </div>

        {/* === ITEM 4: DOKUMEN DIGITAL (Hijau - Lebar 1 Kolom) === */}
        {/* Sekarang sejajar di tengah bawah */}
        <div className="lg:col-span-1">
          <InfoCard title="Dokumen Digital" icon={FileText} variant="emerald">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-slate-500">2 Berkas tersimpan.</p>
              <button className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline">
                <Plus size={14} /> Tambah
              </button>
            </div>
            {/* Ubah layout jadi vertical stack biar muat di kolom kecil */}
            <div className="space-y-3">
              <DocumentItem type="PDF" name="Scan_KTP.pdf" size="1.2 MB" date="20 Jan 2023" />
              <DocumentItem type="JPG" name="Kartu_Keluarga.jpg" size="2.4 MB" date="20 Jan 2023" />
            </div>
          </InfoCard>
        </div>

        {/* === ITEM 5: KONTAK DARURAT (Merah - Lebar 1 Kolom) === */}
        {/* Pindah ke Kanan Bawah */}
        <div className="lg:col-span-1">
          <InfoCard title="Kontak Darurat" icon={ShieldAlert} variant="red">
            <div className="bg-rose-50 rounded-xl border border-rose-100 p-4 text-center">
              <p className="text-[10px] font-bold text-rose-400 uppercase mb-2">Hubungi Segera</p>
              <p className="text-lg font-bold text-slate-800 mb-1">Siti Rahmawati</p>
              <p className="text-xs text-slate-500 mb-4">Istri • Serumah</p>

              <a href="tel:08123456789" className="block w-full py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold rounded-lg shadow-sm shadow-rose-200 transition-all">
                Panggil Sekarang
              </a>
            </div>
          </InfoCard>
        </div>
      </div>
    </div>
  );
}

// --- Component Helper (Dokumen) ---
function DocumentItem({ type, name, size, date }: { type: string; name: string; size: string; date: string }) {
  const isPdf = type === "PDF";

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-emerald-200 hover:shadow-md transition-all cursor-pointer group">
      <div className={`w-10 h-10 ${isPdf ? "bg-rose-100 text-rose-600" : "bg-blue-100 text-blue-600"} rounded-lg flex items-center justify-center font-bold text-[10px]`}>{type}</div>

      <div className="flex-1 overflow-hidden">
        <p className="text-sm font-bold text-slate-700 truncate group-hover:text-emerald-700 transition-colors">{name}</p>
        <p className="text-[10px] text-slate-400">
          {size} • {date}
        </p>
      </div>

      <button className="text-slate-400 hover:text-slate-600 p-2 bg-white rounded-lg border border-slate-100 shadow-sm" title="Download">
        <Download size={14} />
      </button>
    </div>
  );
}
