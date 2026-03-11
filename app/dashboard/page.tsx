"use client";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import { Car, MapPin, Clock, CreditCard, TrendingUp, Star, ArrowRight, Navigation, Zap } from "lucide-react";
import { MOCK_RIDES, fmtCurrency, fmtDate, statusBadge } from "@/lib/data";
import MockMap from "@/components/maps/MockMap";

export default function Dashboard() {
  const { user } = useAuth();
  const recent = MOCK_RIDES.slice(0, 3);
  const totalSpent = MOCK_RIDES.filter(r => r.status === "completed").reduce((s, r) => s + r.fare, 0);

  const stats = [
    { label: "Total Rides", value: MOCK_RIDES.length, icon: Car, color: "text-orange-400", bg: "bg-orange-500/10" },
    { label: "Total Spent", value: fmtCurrency(totalSpent), icon: CreditCard, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Avg Rating", value: "4.8★", icon: Star, color: "text-yellow-400", bg: "bg-yellow-500/10" },
    { label: "Km Covered", value: "312 km", icon: Navigation, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  ];

  return (
    <div className="space-y-7 animate-fadeUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Hey, {user?.name?.split(" ")[0]} 👋</h1>
          <p className="page-sub">Welcome back! Ready for your next ride?</p>
        </div>
        <Link href="/booking" className="btn-primary">
          <MapPin className="w-4 h-4" /> Book a Ride
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="stat">
            <div className={`stat-icon ${bg}`}><Icon className={`w-5 h-5 ${color}`} /></div>
            <div>
              <div className="font-display text-xl font-bold text-white">{value}</div>
              <div className="text-zinc-500 text-xs">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick book + Map */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Quick book card */}
        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-white text-lg">Quick Book</h2>
            <span className="badge-green flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />5 drivers nearby</span>
          </div>
          <div className="space-y-2.5">
            <div className="relative">
              <div className="absolute left-3.5 top-3.5 w-2.5 h-2.5 bg-orange-500 rounded-full" />
              <input type="text" placeholder="Enter pickup location..." className="input pl-9" />
            </div>
            <div className="relative">
              <div className="absolute left-3.5 top-3.5 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
              <input type="text" placeholder="Enter destination..." className="input pl-9" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["Economy","Premium","SUV"].map((t, i) => (
              <button key={t} className={`py-2 rounded-xl text-xs font-semibold border transition-all ${i === 0 ? "bg-orange-500/10 border-orange-500/30 text-orange-400" : "border-zinc-700 text-zinc-500 hover:border-zinc-600"}`}>{t}</button>
            ))}
          </div>
          <Link href="/booking" className="btn-primary w-full">
            <Zap className="w-4 h-4" /> Find Drivers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Map preview */}
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
            <h2 className="font-display font-bold text-white">Nearby Drivers</h2>
            <span className="badge-green">Live</span>
          </div>
          <MockMap height="270px" className="rounded-none" />
        </div>
      </div>

      {/* Recent rides */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-white text-lg">Recent Rides</h2>
          <Link href="/history" className="text-orange-400 hover:text-orange-300 text-sm flex items-center gap-1">View all <ArrowRight className="w-3 h-3" /></Link>
        </div>
        <div className="space-y-3">
          {recent.map(ride => (
            <div key={ride.id} className="card-hover flex items-center gap-4">
              <img src={ride.driverAvatar} alt={ride.driver} className="w-11 h-11 rounded-xl object-cover border border-zinc-700 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-white font-medium text-sm">{ride.driver}</span>
                  <span className={statusBadge(ride.status)}>{ride.status}</span>
                </div>
                <div className="text-zinc-500 text-xs truncate">{ride.pickup} → {ride.dropoff}</div>
                <div className="text-zinc-700 text-xs">{fmtDate(ride.date)}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-white font-bold">{ride.status === "cancelled" ? "—" : fmtCurrency(ride.fare)}</div>
                <div className="text-zinc-600 text-xs">{ride.distance}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
