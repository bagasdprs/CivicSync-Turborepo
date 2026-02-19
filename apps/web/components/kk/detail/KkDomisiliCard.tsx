import { MapPin } from "lucide-react";

export function KkDomisiliCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-fit sticky top-6">
      {/* --- Bagian Teks Alamat --- */}
      <div className="flex items-center gap-2 mb-6">
        <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
          <MapPin size={18} />
        </div>
        <h2 className="text-base font-bold text-slate-800">Informasi Domisili</h2>
      </div>

      <div className="space-y-5">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Alamat Lengkap</p>
          <p className="text-sm font-medium text-slate-700 leading-relaxed">
            Jl. Merpati No. 4, RT 02/RW 05
            <br />
            Komp. Perumahan Griya Asri
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Kelurahan</p>
            <p className="text-sm font-bold text-slate-700">Cigadung</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Kecamatan</p>
            <p className="text-sm font-bold text-slate-700">Cibeunying Kaler</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Kota/Kab</p>
            <p className="text-sm font-bold text-slate-700">Bandung</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Provinsi</p>
            <p className="text-sm font-bold text-slate-700">Jawa Barat</p>
          </div>
          <div className="col-span-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Kode Pos</p>
            <p className="text-sm font-bold text-slate-700">40191</p>
          </div>
        </div>
      </div>

      {/* --- NEW: Bagian Peta (Live Map) --- */}
      <div className="mt-6 pt-6 border-t border-slate-100">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Titik Lokasi</p>

        {/* Container Peta */}
        <div className="w-full h-44 rounded-xl overflow-hidden border border-slate-200 shadow-inner relative group bg-slate-50">
          {/* Iframe Google Maps (Dummy Lokasi Bandung) */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.6091242787!2d107.57311654129782!3d-6.903444341687889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398252477f%3A0x146a1f93d3e815b2!2sBandung%2C%20Bandung%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
          ></iframe>

          {/* Glass Overlay Koordinat (Mirip di desain kamu) */}
          <div className="absolute bottom-2 left-2 right-2 bg-white/80 backdrop-blur-md p-2 rounded-lg border border-white/50 flex items-center justify-between shadow-sm">
            <span className="text-[10px] font-mono font-semibold text-slate-600">Lat: -6.9147, Long: 107.6098</span>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
