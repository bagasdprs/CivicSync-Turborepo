import { Check, Lightbulb } from "lucide-react";

interface KkSidebarProps {
  currentStep: number;
}

export function KkSidebar({ currentStep }: KkSidebarProps) {
  const steps = [
    { id: 1, title: "Informasi Kepala Keluarga", desc: "Data dasar kepala keluarga" },
    { id: 2, title: "Alamat & Lokasi", desc: "Domisili sesuai KTP" },
    { id: 3, title: "Dokumen Pendukung", desc: "Upload scan KK & KTP" },
    { id: 4, title: "Review & Submit", desc: "Periksa kembali data" },
  ];

  return (
    <div className="space-y-8 sticky top-6">
      {/* --- Stepper Vertikal --- */}
      <div className="relative">
        {/* Garis Latar Belakang (Connecting Line) */}
        <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-100 -z-10"></div>

        <div className="space-y-6">
          {steps.map((step) => {
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <div key={step.id} className="flex items-start gap-4">
                {/* Lingkaran Angka/Centang */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-all duration-300 border-2 ${
                    isCompleted ? "bg-emerald-500 border-emerald-500 text-white" : isActive ? "bg-emerald-50 border-emerald-500 text-emerald-600 shadow-sm" : "bg-white border-slate-200 text-slate-400"
                  }`}
                >
                  {isCompleted ? <Check size={18} strokeWidth={3} /> : step.id}
                </div>

                {/* Teks Step */}
                <div className="pt-1.5">
                  <p className={`text-sm font-bold transition-colors ${isActive || isCompleted ? "text-slate-800" : "text-slate-400"}`}>{step.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* --- Kotak Tips Pengisian --- */}
      <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute -right-4 -top-4 text-blue-100 opacity-50">
          <Lightbulb size={80} />
        </div>
        <div className="flex items-center gap-2 mb-2 relative z-10">
          <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
            <Lightbulb size={16} />
          </div>
          <h4 className="font-bold text-blue-900 text-sm">Tips Pengisian</h4>
        </div>
        <p className="text-xs text-blue-800/80 leading-relaxed relative z-10">Pastikan NIK Kepala Keluarga valid dan belum terdaftar di KK lain. Gunakan format foto/scan yang jelas untuk dokumen pendukung.</p>
      </div>
    </div>
  );
}
