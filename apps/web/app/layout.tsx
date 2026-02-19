import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Pake font Inter biar modern
import { Sidebar } from "@/components/layout/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Civic Sync - Dashboard RT",
  description: "Sistem Manajemen Warga Modern",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      {/* Tambahkan h-screen dan overflow-hidden di body */}
      <body className={`${inter.className} bg-slate-50 text-slate-900 h-screen overflow-hidden`}>
        <div className="flex h-full">
          {/* Sidebar tetap Fixed width */}
          <div className="w-64 flex-shrink-0 h-full">
            <Sidebar />
          </div>

          {/* Main Content: Ini yang boleh scroll (overflow-y-auto) */}
          <main className="flex-1 h-full overflow-y-auto bg-slate-50/50">{children}</main>
        </div>
      </body>
    </html>
  );
}
