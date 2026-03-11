"use client";
import { MapPin, Navigation, Car } from "lucide-react";

interface Props {
  pickup?: string;
  dropoff?: string;
  showDriver?: boolean;
  height?: string;
  className?: string;
}

export default function MockMap({ pickup, dropoff, showDriver = false, height = "300px", className = "" }: Props) {
  return (
    <div className={`mock-map rounded-2xl relative ${className}`} style={{ height }}>
      {/* Roads */}
      {[18, 45, 72].map(p => <div key={`h${p}`} className="road-h" style={{ top: `${p}%` }} />)}
      {[25, 52, 76].map(p => <div key={`v${p}`} className="road-v" style={{ left: `${p}%` }} />)}

      {/* Route line */}
      {pickup && dropoff && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 26% 30% C 40% 38%, 55% 55%, 70% 68%" stroke="#f97316" strokeWidth="2.5" strokeDasharray="7,4" fill="none" opacity="0.65" />
        </svg>
      )}

      {/* Pickup */}
      {pickup && (
        <div className="absolute top-[28%] left-[24%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
          <div className="w-8 h-8 bg-orange-500 rounded-full border-2 border-white shadow-xl shadow-orange-500/50 flex items-center justify-center">
            <MapPin className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="mt-1 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded-md whitespace-nowrap max-w-[110px] truncate text-center">{pickup}</div>
        </div>
      )}

      {/* Dropoff */}
      {dropoff && (
        <div className="absolute top-[66%] left-[70%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
          <div className="w-7 h-7 bg-emerald-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
            <Navigation className="w-3 h-3 text-white" />
          </div>
          <div className="mt-1 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded-md whitespace-nowrap max-w-[110px] truncate text-center">{dropoff}</div>
        </div>
      )}

      {/* Driver moving dot */}
      {showDriver && (
        <div className="absolute top-[44%] left-[42%] z-10">
          <div className="relative">
            <div className="w-5 h-5 bg-orange-500 rounded-full border-2 border-white shadow-lg z-10 relative flex items-center justify-center animate-carMove">
              <Car className="w-2.5 h-2.5 text-white" />
            </div>
            <div className="absolute inset-0 bg-orange-400 rounded-full animate-pulseRing opacity-20" />
          </div>
        </div>
      )}

      {/* Multiple driver dots (when no active ride) */}
      {!showDriver && !pickup && (
        <>
          {[{t:"20%",l:"35%"},{t:"55%",l:"60%"},{t:"70%",l:"25%"},{t:"35%",l:"75%"}].map((pos,i) => (
            <div key={i} className="absolute z-10" style={{top:pos.t,left:pos.l}}>
              <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full border border-white shadow opacity-80" />
            </div>
          ))}
        </>
      )}

      {/* Info */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur text-[10px] text-zinc-400 px-3 py-1 rounded-full whitespace-nowrap">
        🗺️ Live map — connect Google Maps API for real navigation
      </div>
    </div>
  );
}
