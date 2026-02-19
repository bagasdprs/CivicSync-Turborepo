import { FileText, UploadCloud, Image as ImageIcon } from "lucide-react";

export function StepDocument() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header Card Form */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-emerald-500">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <FileText size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Upload Dokumen</h2>
            <p className="text-xs text-slate-500">Unggah file scan/foto Kartu Keluarga yang jelas dan terbaca.</p>
          </div>
        </div>

        {/* Area Upload (Drag & Drop Mockup) */}
        <div className="border-2 border-dashed border-slate-200 hover:border-emerald-400 bg-slate-50/50 hover:bg-emerald-50/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer group">
          <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud size={32} className="text-slate-400 group-hover:text-emerald-500 transition-colors" />
          </div>

          <h3 className="text-sm font-bold text-slate-700 mb-1">Klik untuk upload atau drag & drop</h3>
          <p className="text-xs text-slate-500 mb-6">Format yang didukung: JPG, PNG, atau PDF (Max. 5MB)</p>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm">
              <ImageIcon size={14} /> JPG / PNG
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm">
              <FileText size={14} /> PDF
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
