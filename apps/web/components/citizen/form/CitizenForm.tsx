"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Save } from "lucide-react";

// Import komponen Step yang udah kita bikin kemarin
import { StepIndicator } from "./StepIndicator";
import { StepPersonal } from "./StepPersonal";
import { StepAddress } from "./StepAddress";
import { StepFamily } from "./StepFamily";

// Props buat nentuin ini mode Edit atau Create
interface CitizenFormProps {
  isEdit?: boolean;
  citizenId?: string;
}

export function CitizenForm({ isEdit = false, citizenId }: CitizenFormProps) {
  const [currentStep, setCurrentStep] = useState(1);

  // Logic Navigasi Stepper
  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // Dinamis: Judul berubah tergantung mode
  const title = isEdit ? "Edit Data Warga" : "Tambah Warga Baru";
  const subtitle = isEdit ? `Mengubah data untuk ID Warga: ${citizenId}` : "Pastikan data yang diinput valid sesuai dokumen resmi.";

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-10 pb-32">
      {/* 1. Header Navigation */}
      <div className="max-w-3xl mx-auto mb-8 flex items-center gap-4">
        <Link href="/citizen" className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-all shadow-sm">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>

      {/* 2. Step Indicator */}
      <StepIndicator currentStep={currentStep} />

      {/* 3. Main Form Card */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 md:p-8 min-h-[400px]">
          {/* Render Component Berdasarkan Step */}
          {currentStep === 1 && <StepPersonal />}
          {currentStep === 2 && <StepAddress />}
          {currentStep === 3 && <StepFamily />}
        </div>

        {/* 4. Footer Actions */}
        <div className="bg-slate-50 p-6 border-t border-slate-100 flex items-center justify-between">
          <div className={currentStep === 1 ? "invisible" : ""}>
            <button onClick={handleBack} className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-white hover:border-slate-300 transition-all">
              Kembali
            </button>
          </div>

          <button onClick={handleNext} className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all">
            {currentStep === 3 ? (
              <>
                {/* Tombol Simpan berubah text-nya kalau lagi mode Edit */}
                <Save size={18} /> {isEdit ? "Update Data" : "Simpan Data"}
              </>
            ) : (
              <>
                Lanjut <ChevronRight size={18} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
