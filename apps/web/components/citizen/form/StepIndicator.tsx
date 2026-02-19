import React from "react";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const steps = [
    { id: 1, label: "Data Pribadi" },
    { id: 2, label: "Alamat & Kontak" }, // Kita gabung biar ringkas
    { id: 3, label: "Keluarga" },
  ];

  return (
    <div className="flex items-center justify-between w-full max-w-2xl mx-auto mb-10 relative">
      {/* Garis Penghubung (Background Line) */}
      <div className="absolute top-5 left-0 w-full h-1 bg-slate-100 -z-10 rounded-full"></div>

      {/* Garis Progress (Active Line) - Dinamis berdasarkan step */}
      <div className="absolute top-5 left-0 h-1 bg-emerald-500 -z-10 rounded-full transition-all duration-500" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>

      {steps.map((step) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.id < currentStep;

        return (
          <div key={step.id} className="flex flex-col items-center gap-2 bg-slate-50 px-2">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2 ${
                isCompleted ? "bg-emerald-500 border-emerald-500 text-white" : isActive ? "bg-white border-emerald-500 text-emerald-600 shadow-lg shadow-emerald-100 scale-110" : "bg-white border-slate-200 text-slate-400"
              }`}
            >
              {isCompleted ? <Check size={18} strokeWidth={3} /> : step.id}
            </div>
            <span className={`text-xs font-semibold transition-colors duration-300 ${isActive || isCompleted ? "text-emerald-700" : "text-slate-400"}`}>{step.label}</span>
          </div>
        );
      })}
    </div>
  );
}
