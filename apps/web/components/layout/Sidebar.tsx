"use client";

import Link from "next/link";
import { LayoutDashboard, Users, FileText, Settings, LogOut, Wallet, Building2, ShieldCheck, Menu, LucideIcon } from "lucide-react";
import { usePathname } from "next/navigation";

// Definisi Tipe Data biar rapi (TypeScript)
interface MenuItem {
  icon: LucideIcon;
  label: string;
  href: string;
}

interface MenuGroup {
  label: string;
  items: MenuItem[];
}

export function Sidebar() {
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const menuGroups: MenuGroup[] = [
    {
      label: "MAIN MENU",
      items: [
        { icon: LayoutDashboard, label: "Dashboard", href: "/" },
        { icon: Users, label: "Data Warga", href: "/citizen" },
        { icon: Building2, label: "Data KK", href: "/kk" },
        { icon: Wallet, label: "Keuangan", href: "/keuangan" },
        { icon: FileText, label: "Laporan", href: "/laporan" },
      ],
    },
    {
      label: "SYSTEM",
      items: [
        { icon: ShieldCheck, label: "User Management", href: "/users" },
        { icon: Settings, label: "Settings", href: "/settings" },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-[#0f172a] text-white h-screen fixed left-0 top-0 flex flex-col border-r border-slate-800 z-50">
      {/* 1. Logo Area */}
      <div className="p-6 flex items-center justify-between border-b border-slate-800/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
            <Building2 className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Civic<span className="text-emerald-500">Sync</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wider">RT MANAGEMENT</p>
          </div>
        </div>
        {/* Tombol Menu Mobile (Opsional) */}
        <button className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors lg:hidden">
          <Menu size={20} />
        </button>
      </div>

      {/* 2. Menu Items (Scrollable) */}
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {menuGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 pl-3">{group.label}</p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = isLinkActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                      isActive ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/20 font-medium" : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                    }`}
                  >
                    <item.icon size={20} className={isActive ? "text-white" : "text-slate-500 group-hover:text-white transition-colors"} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* 3. User Profile (Bottom) */}
      <div className="p-4 border-t border-slate-800 bg-[#0f172a]">
        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer group">
          {/* Fix: bg-linear-to-tr diganti jadi bg-gradient-to-tr (Standard Tailwind) */}
          <div className="w-10 h-10 rounded-full bg-linear-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold shadow-sm ring-2 ring-slate-900">AG</div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-white truncate group-hover:text-emerald-400 transition-colors">Admin Ganteng</p>
            <p className="text-xs text-slate-400 truncate">Ketua RT 005</p>
          </div>
          <LogOut size={18} className="text-slate-500 hover:text-rose-400 transition-colors" />
        </div>
      </div>
    </aside>
  );
}
