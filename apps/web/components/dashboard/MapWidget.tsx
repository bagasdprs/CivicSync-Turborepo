// apps/web/components/dashboard/MapWidget.tsx
import { MapPin, Maximize2 } from "lucide-react";

function MapWidget() {
  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-sm relative h-64 w-full group">
      {/* Background Map Image (Placeholder dari Unsplash) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop')" }}
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-transparent to-transparent" />

      {/* Map Pins (Dummy Pins) */}
      <div className="absolute top-1/2 left-1/3 animate-bounce">
        <MapPin className="text-emerald-500 drop-shadow-lg fill-emerald-500/20" size={32} />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-pulse">
        <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>
      </div>

      {/* Info Box */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Live Monitoring</p>
            <h4 className="text-white font-bold text-lg">Wilayah RT 005</h4>
            <p className="text-slate-300 text-xs">2 Events Active • 1 Laporan Pending</p>
          </div>
          <button className="bg-white/10 hover:bg-white/20 p-2 rounded-lg backdrop-blur-md text-white transition-colors">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default MapWidget;
