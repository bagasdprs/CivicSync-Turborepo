import { CheckSquare, User, MapPin, FileText } from "lucide-react";

export function StepReview() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header Card Form */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-emerald-500">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckSquare size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Review & Submit</h2>
            <p className="text-xs text-slate-500">Periksa kembali data yang telah diisi sebelum disimpan ke sistem.</p>
          </div>
        </div>

        {/* Ringkasan Step 1 */}
        <div className="mb-6">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-3">
            <User size={16} className="text-slate-400" /> Informasi Kepala Keluarga
          </h3>
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nama Lengkap</p>
              <p className="text-sm font-semibold text-slate-800">Ahmad Supriyadi</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nomor KK</p>
              <p className="text-sm font-mono font-semibold text-slate-800">3276012410880001</p>
            </div>
          </div>
        </div>

        {/* Ringkasan Step 2 */}
        <div className="mb-6">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-3">
            <MapPin size={16} className="text-slate-400" /> Alamat Domisili
          </h3>
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Alamat Lengkap</p>
            <p className="text-sm font-medium text-slate-700">Jl. Merpati No. 4, RT 02/RW 05, Kel. Cigadung, Kec. Cibeunying Kaler, Kota Bandung</p>
          </div>
        </div>

        {/* Ringkasan Step 3 */}
        <div>
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-3">
            <FileText size={16} className="text-slate-400" /> Dokumen
          </h3>
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex items-center justify-center text-emerald-500 shadow-sm">
                <CheckSquare size={18} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-700">scan_kk_ahmad.pdf</p>
                <p className="text-xs text-slate-400">1.2 MB</p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">Telah diunggah</span>
          </div>
        </div>
      </div>
    </div>
  );
}
