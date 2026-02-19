"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Save } from "lucide-react";

import { KkSidebar } from "./KkSidebar";
import { StepHeadFamily } from "./StepHeadFamily";
import { StepAddress } from "./StepAddress"; // <-- Tambahan Baru
import { StepDocument } from "./StepDocument"; // <-- Tambahan Baru
import { StepReview } from "./StepReview";

export function KkForm() {
  const [currentStep, setCurrentStep] = useState(1);

  // Navigasi
  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-8 pb-32">
      {/* Top Header & Back Button */}
      <div className="mb-8 flex flex-col items-start gap-4">
        <Link href="/kk" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors">
          <ArrowLeft size={16} /> Kembali ke Daftar KK
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Tambah KK Baru</h1>
          <p className="text-sm text-slate-500 mt-1">Lengkapi data kartu keluarga baru dengan benar.</p>
        </div>
      </div>

      {/* Grid Layout Induk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Kolom Kiri: Stepper */}
        <div className="lg:col-span-3">
          <KkSidebar currentStep={currentStep} />
        </div>

        {/* Kolom Kanan: Area Form */}
        <div className="lg:col-span-9">
          {/* --- RENDER DINAMIS SESUAI STEP --- */}
          <div className="min-h-[400px] mb-6">
            {currentStep === 1 && <StepHeadFamily />}
            {currentStep === 2 && <StepAddress />}
            {currentStep === 3 && <StepDocument />}
            {currentStep === 4 && <StepReview />}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-200">
            <button onClick={handleBack} className={`px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all ${currentStep === 1 ? "opacity-0 pointer-events-none" : ""}`}>
              Kembali
            </button>

            <button onClick={handleNext} className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all">
              {currentStep === 4 ? (
                <>
                  {" "}
                  <Save size={18} /> Simpan Data KK{" "}
                </>
              ) : (
                <>
                  {" "}
                  Lanjut <ChevronRight size={18} />{" "}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
