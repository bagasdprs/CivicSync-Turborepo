"use client";

import React from "react";
import Link from "next/link";
import { Search, Filter, Download, Plus, Eye, Pencil, Trash2 } from "lucide-react";

// 1. Definisikan Tipe Data (Pengganti 'any')
interface Citizen {
  id: string | number;
  nik: string;
  nama: string;
  status: string;
  // Tambahkan field lain jika perlu, misal: alamat, umur, dll.
}

interface CitizenTableProps {
  data: Citizen[];
}

function CitizenTable({ data }: CitizenTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
      {/* 1. TOOLBAR (Title & Top Actions) */}
      <div className="p-5 border-b border-slate-100 space-y-4">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-800">Manajemen Data Warga</h2>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              <Download size={16} /> Export
            </button>
            <Link href="/citizen/create" className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-200">
              <Plus size={16} /> Tambah Warga
            </Link>
          </div>
        </div>

        {/* 2. FILTER BAR (Search, Selects, Filter Button) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search Bar (Lebar) */}
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Cari Nama atau NIK..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>

          {/* Status Select */}
          <div className="md:col-span-3">
            <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:border-emerald-500 cursor-pointer">
              <option>Semua Status</option>
              <option>Tetap</option>
              <option>Kontrak / Kost</option>
              <option>Pindah</option>
            </select>
          </div>

          {/* Blok Select */}
          <div className="md:col-span-3">
            <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:border-emerald-500 cursor-pointer">
              <option>Semua Blok</option>
              <option>Blok A</option>
              <option>Blok B</option>
              <option>Blok C</option>
            </select>
          </div>

          {/* Filter Button (Icon Only - Biar Icon 'Filter' terpakai) */}
          <div className="md:col-span-1">
            <button className="w-full h-full flex items-center justify-center bg-white border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-emerald-600 transition-colors" title="Filter Lanjutan">
              <Filter size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* 3. TABLE CONTENT */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">NIK / Identitas</th>
              <th className="px-6 py-4">Nama Lengkap</th>
              <th className="px-6 py-4">Alamat</th>
              <th className="px-6 py-4">Status & Peran</th>
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((citizen) => (
              <tr key={citizen.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-mono text-slate-700 font-medium">{citizen.nik}</span>
                    <span className="text-xs text-slate-400 mt-0.5">Laki-laki • 26 th</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">{citizen.nama.substring(0, 2).toUpperCase()}</div>
                    <div>
                      <p className="font-semibold text-slate-700">{citizen.nama}</p>
                      <p className="text-xs text-slate-400">0812-3456-7890</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm text-slate-600">Blok A4 / No. 12</span>
                    <span className="text-xs text-slate-400">RT 005 / RW 01</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col items-start gap-1">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${citizen.status === "TETAP" ? "bg-emerald-100 text-emerald-700 border border-emerald-200" : "bg-amber-100 text-amber-700 border border-amber-200"}`}
                    >
                      {citizen.status}
                    </span>
                    <span className="text-xs text-slate-500">Kepala Keluarga</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link href={`/citizen/${citizen.id}`} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Lihat Detail">
                      <Eye size={16} />
                    </Link>

                    <Link href={`/citizen/edit/${citizen.id}`} className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors block" title="Edit">
                      <Pencil size={16} />
                    </Link>
                    <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Hapus">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-8 text-slate-400">
                  Tidak ada data warga ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 4. PAGINATION */}
      <div className="p-5 border-t border-slate-100 flex justify-between items-center">
        <p className="text-sm text-slate-500">
          Menampilkan{" "}
          <span className="font-bold text-slate-800">
            {data.length > 0 ? 1 : 0}-{data.length}
          </span>{" "}
          data warga
        </p>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-500 hover:bg-slate-50 disabled:opacity-50">Prev</button>
          <button className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-medium shadow-sm">1</button>
          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">2</button>
          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-500 hover:bg-slate-50">Next</button>
        </div>
      </div>
    </div>
  );
}

export default CitizenTable;
