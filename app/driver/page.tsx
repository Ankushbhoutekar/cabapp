"use client";
import { useState } from "react";
import { Car, Star, TrendingUp, Clock, Check, X, Phone, Shield, Zap, MapPin, Navigation } from "lucide-react";
import toast from "react-hot-toast";
import { MOCK_REQUESTS, fmtCurrency } from "@/lib/data";
import MockMap from "@/components/maps/MockMap";
import { useAuth } from "@/lib/auth-context";

export default function DriverPage() {
  const { user } = useAuth();
  const [online, setOnline] = useState(false);
  const [requests, setRequests] = useState(MOCK_REQUESTS);
  const [activeRide, setActiveRide] = useState<typeof MOCK_REQUESTS[0] | null>(null);
  const [rideState, setRideState] = useState<"accepted"|"picking"|"enroute"|"done"|null>(null);

  const toggleOnline = () => {
    setOnline(v => { toast.success(!v ? "✅ You are now online!" : "You are now offline."); return !v; });
  };

  const accept = (req: typeof MOCK_REQUESTS[0]) => {
    setActiveRide(req); setRideState("accepted");
    setRequests(r => r.filter(x => x.id !== req.id));
    toast.success(`Accepted! Head to ${req.pickup}`);
  };

  const decline = (id: string) => { setRequests(r => r.filter(x => x.id !== id)); toast("Declined."); };

  const stats = [
    { label: "Today Earned", value: fmtCurrency(1480), icon: TrendingUp, c: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Rides Today", value: "8", icon: Car, c: "text-orange-400", bg: "bg-orange-500/10" },
    { label: "Rating", value: "4.9★", icon: Star, c: "text-yellow-400", bg: "bg-yellow-500/10" },
    { label: "Hours Online", value: "6.2h", icon: Clock, c: "text-blue-400", bg: "bg-blue-500/10" },
  ];

  return (
    <div className="space-y-6 animate-fadeUp">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Driver Dashboard</h1>
          <p className="page-sub">Manage rides and your availability</p>
        </div>
        <button onClick={toggleOnline} className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-semibold text-sm border-2 transition-all ${online ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600"}`}>
          <div className={`w-2.5 h-2.5 rounded-full ${online ? "bg-emerald-400 animate-pulse" : "bg-zinc-600"}`} />
          {online ? "Online" : "Go Online"}
        </button>
      </div>

      {/* Driver profile card */}
      <div className="card flex items-center gap-5">
        <div className="relative">
          <img src={user?.avatar} alt={user?.name} className="w-16 h-16 rounded-2xl border-2 border-zinc-700 object-cover" />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-zinc-900"><Shield className="w-2.5 h-2.5 text-white" /></div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-bold text-white text-xl">{user?.name}</h2>
            <span className="badge-blue">Verified</span>
          </div>
          <div className="text-zinc-400 text-sm">Toyota Innova · DL 3C AB 1234</div>
          <div className="flex items-center gap-4 mt-1 text-xs text-zinc-500">
            <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400" />4.9 rating</span>
            <span>1,245 total rides</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-zinc-500 text-xs">Total Earnings</div>
          <div className="font-display font-bold text-2xl text-white">{fmtCurrency(124800)}</div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, c, bg }) => (
          <div key={label} className="stat">
            <div className={`stat-icon ${bg}`}><Icon className={`w-5 h-5 ${c}`} /></div>
            <div><div className="font-display text-xl font-bold text-white">{value}</div><div className="text-zinc-500 text-xs">{label}</div></div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Requests / Active ride panel */}
        <div className="space-y-4">
          {/* Active ride */}
          {activeRide && rideState && (
            <div className="card-orange">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-white">Active Ride</h3>
                <span className={rideState === "done" ? "badge-green" : rideState === "enroute" ? "badge-orange" : "badge-blue"}>
                  {rideState === "accepted" ? "Head to Pickup" : rideState === "picking" ? "Picking Up" : rideState === "enroute" ? "En Route" : "Completed ✓"}
                </span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <img src={activeRide.riderAvatar} alt={activeRide.rider} className="w-12 h-12 rounded-xl border border-zinc-600" />
                <div className="flex-1"><div className="font-semibold text-white">{activeRide.rider}</div><div className="text-zinc-400 text-xs">{activeRide.rideType} · {activeRide.distance}</div></div>
                <div className="text-orange-400 font-bold text-lg">{fmtCurrency(activeRide.fare)}</div>
              </div>
              <div className="space-y-1.5 mb-4">
                {[{dot:"bg-orange-500",lbl:"From",val:activeRide.pickup},{dot:"bg-emerald-500",lbl:"To",val:activeRide.dropoff}].map(item => (
                  <div key={item.lbl} className="flex items-start gap-2 text-xs"><div className={`w-2 h-2 ${item.dot} rounded-full mt-1 flex-shrink-0`} /><span className="text-zinc-500">{item.lbl}:</span><span className="text-zinc-300 truncate">{item.val}</span></div>
                ))}
              </div>
              <div className="flex gap-2">
                {rideState === "accepted" && <button onClick={() => setRideState("picking")} className="btn-primary flex-1 text-sm py-2"><MapPin className="w-4 h-4" /> Arrived at Pickup</button>}
                {rideState === "picking" && <button onClick={() => setRideState("enroute")} className="btn-primary flex-1 text-sm py-2"><Zap className="w-4 h-4" /> Start Ride</button>}
                {rideState === "enroute" && <button onClick={() => setRideState("done")} className="btn-primary flex-1 text-sm py-2"><Check className="w-4 h-4" /> Complete Ride</button>}
                {rideState === "done" && <button onClick={() => { setActiveRide(null); setRideState(null); }} className="btn-secondary flex-1 text-sm py-2">Done</button>}
                <button className="btn-secondary px-4 text-sm py-2"><Phone className="w-4 h-4" /></button>
              </div>
            </div>
          )}

          {/* Requests */}
          {!activeRide && (
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-white">Incoming Requests</h3>
                {online ? <span className="badge-green flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />Live</span> : <span className="badge-zinc">Offline</span>}
              </div>

              {!online && (
                <div className="text-center py-10">
                  <div className="text-5xl mb-3">😴</div>
                  <div className="text-zinc-400 font-medium mb-1">You are offline</div>
                  <div className="text-zinc-600 text-sm mb-4">Toggle online to start receiving ride requests</div>
                  <button onClick={toggleOnline} className="btn-primary px-6 py-2.5">Go Online</button>
                </div>
              )}

              {online && requests.length === 0 && (
                <div className="text-center py-10">
                  <div className="text-5xl mb-3">⏳</div>
                  <div className="text-zinc-400 font-medium">Waiting for requests...</div>
                  <div className="text-zinc-600 text-sm mt-1">New rides will appear here instantly</div>
                </div>
              )}

              {online && requests.map(req => (
                <div key={req.id} className="bg-zinc-800 rounded-xl p-4 border border-zinc-700 hover:border-zinc-600 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={req.riderAvatar} alt={req.rider} className="w-10 h-10 rounded-xl border border-zinc-600" />
                    <div className="flex-1">
                      <div className="font-semibold text-white text-sm">{req.rider}</div>
                      <div className="text-zinc-500 text-xs flex items-center gap-1.5">{req.rideType}<span>·</span>{req.distance}<span>·</span><Clock className="w-2.5 h-2.5" />{req.eta}</div>
                    </div>
                    <div className="font-bold text-orange-400 text-base">{fmtCurrency(req.fare)}</div>
                  </div>
                  <div className="space-y-1.5 mb-3">
                    {[{dot:"bg-orange-500",lbl:"From",val:req.pickup},{dot:"bg-emerald-500",lbl:"To",val:req.dropoff}].map(item => (
                      <div key={item.lbl} className="flex items-start gap-2 text-xs"><div className={`w-2 h-2 ${item.dot} rounded-full mt-1 flex-shrink-0`} /><span className="text-zinc-500">{item.lbl}:</span><span className="text-zinc-300 truncate">{item.val}</span></div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => accept(req)} className="btn-primary flex-1 text-sm py-2"><Check className="w-4 h-4" /> Accept</button>
                    <button onClick={() => decline(req.id)} className="btn-danger flex-1 text-sm py-2"><X className="w-4 h-4" /> Decline</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Map */}
        <div className="card p-0 overflow-hidden sticky top-8">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
            <h3 className="font-display font-semibold text-white">Your Location</h3>
            <span className={online ? "badge-green" : "badge-red"}>{online ? "Online" : "Offline"}</span>
          </div>
          <MockMap pickup={activeRide?.pickup} dropoff={activeRide?.dropoff} showDriver={!!activeRide} height="420px" className="rounded-none" />
        </div>
      </div>
    </div>
  );
}
