import React from "react";
import { LucideIcon } from "lucide-react";

// Pilihan warna sesuai desain Design B
type CardVariant = "orange" | "blue" | "red" | "emerald" | "purple";

interface InfoCardProps {
  title: string;
  icon: LucideIcon;
  variant?: CardVariant; // Default nanti kita set ke 'emerald' kalau kosong
  children: React.ReactNode;
}

export function InfoCard({ title, icon: Icon, variant = "emerald", children }: InfoCardProps) {
  // Mapping Style berdasarkan Variant Warna
  const styles = {
    orange: {
      borderTop: "border-t-orange-500",
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    blue: {
      borderTop: "border-t-blue-500",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    red: {
      borderTop: "border-t-rose-500",
      iconBg: "bg-rose-50",
      iconColor: "text-rose-600",
    },
    emerald: {
      borderTop: "border-t-emerald-500",
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    purple: {
      borderTop: "border-t-purple-500",
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  };

  const currentStyle = styles[variant];

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm h-full border-t-4 ${currentStyle.borderTop}`}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${currentStyle.iconBg} ${currentStyle.iconColor}`}>
            <Icon size={20} />
          </div>
          <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

// Sub-component untuk Item Baris
interface InfoItemProps {
  label: string;
  value: string;
}

export function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div>
      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1">{label}</p>
      <p className="text-sm font-bold text-slate-700">{value}</p>
    </div>
  );
}
