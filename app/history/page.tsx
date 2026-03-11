"use client";
import { useState } from "react";
import { Search, Filter, Star, Download, Car, TrendingUp, Clock } from "lucide-react";
import toast from "react-hot-toast";
import { MOCK_RIDES, fmtCurrency, fmtDate, statusBadge } from "@/lib/data";

export default function HistoryPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [ratingModal, setRatingModal] = useState<string | null>(null);
  const [ratings, setRatings] = useState<Record<string,number>>({});
  const [hover, setHover] = useState(0);

  const rides = MOCK_RIDES.filter(r => {
    const ms = filter === "all" || r.status === filter;
    const mq = !search || r.pickup.toLowerCase().includes(search.toLowerCase()) || r.dropoff.toLowerCase().includes(search.toLowerCase()) || r.driver.toLowerCase().includes(search.toLowerCase());
    return ms && mq;
  });

  const completed = MOCK_RIDES.filter(r => r.status === "completed");
  const totalSpent = completed.reduce((s,r) => s+r.fare, 0);

  return (
    <div className="space-y-6 animate-fadeUp">
      <div>
        <h1 className="page-title">Ride History</h1>
        <p className="page-sub">View all past rides, receipts, and rate your drivers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:"Total Rides", value:MOCK_RIDES.length, icon:Car, c:"text-orange-400", bg:"bg-orange-500/10" },
          { label:"Completed", value:completed.length, icon:TrendingUp, c:"text-emerald-400", bg:"bg-emerald-500/10" },
          { label:"Total Spent", value:fmtCurrency(totalSpent), icon:Clock, c:"text-blue-400", bg:"bg-blue-500/10" },
        ].map(({label,value,icon:Icon,c,bg}) => (
          <div key={label} className="stat">
            <div className={`stat-icon ${bg}`}><Icon className={`w-5 h-5 ${c}`} /></div>
            <div><div className="font-display text-xl font-bold text-white">{value}</div><div className="text-zinc-500 text-xs">{label}</div></div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search rides..." className="input pl-10 w-full" />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-zinc-600" />
          {["all","completed","cancelled"].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-xl text-xs font-semibold border capitalize transition-all ${filter===f?"bg-orange-500/10 border-orange-500/30 text-orange-400":"border-zinc-700 text-zinc-500 hover:border-zinc-600"}`}>{f}</button>
          ))}
        </div>
      </div>

      {/* Rides */}
      <div className="space-y-3">
        {rides.length === 0 && (
          <div className="card text-center py-14">
            <div className="text-5xl mb-3">🚗</div>
            <div className="text-zinc-400 font-medium">No rides found</div>
            <div className="text-zinc-600 text-sm mt-1">Try adjusting your filters</div>
          </div>
        )}
        {rides.map(ride => (
          <div key={ride.id} className="card hover:border-zinc-700 transition-all">
            <div className="flex items-start gap-4">
              <img src={ride.driverAvatar} alt={ride.driver} className="w-11 h-11 rounded-xl object-cover border border-zinc-700 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-white text-sm">{ride.driver}</span>
                    <span className={statusBadge(ride.status)}>{ride.status}</span>
                    <span className="badge-zinc">{ride.rideType}</span>
                  </div>
                  <div className="text-right">
                    {ride.status !== "cancelled" ? <div className="font-bold text-white">{fmtCurrency(ride.fare)}</div> : <div className="text-zinc-600 text-sm">Cancelled</div>}
                    {ride.status !== "cancelled" && <div className="text-zinc-600 text-xs">{ride.paymentMethod}</div>}
                  </div>
                </div>
                <div className="text-zinc-600 text-xs mb-2">{fmtDate(ride.date)}</div>
                <div className="space-y-1">
                  {[{dot:"bg-orange-500",val:ride.pickup},{dot:"bg-emerald-500",val:ride.dropoff}].map((item,i) => (
                    <div key={i} className="flex items-center gap-2 text-xs"><div className={`w-2 h-2 ${item.dot} rounded-full flex-shrink-0`} /><span className="text-zinc-400 truncate">{item.val}</span></div>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-zinc-600">
                  <span>{ride.distance}</span><span>·</span><span>{ride.duration}</span><span>·</span>
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />{ride.driverRating}</span>
                </div>
                {ride.status === "completed" && (
                  <div className="flex items-center gap-2 mt-3">
                    {ratings[ride.id] ? (
                      <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map(s => <Star key={s} className={`w-3.5 h-3.5 ${s<=ratings[ride.id]?"fill-yellow-400 text-yellow-400":"text-zinc-700"}`} />)}
                        <span className="text-zinc-600 text-xs ml-1">Your rating</span>
                      </div>
                    ) : (
                      <button onClick={() => setRatingModal(ride.id)} className="flex items-center gap-1.5 text-xs border border-zinc-700 hover:border-yellow-500/30 text-zinc-400 hover:text-yellow-400 rounded-lg px-3 py-1.5 transition-colors">
                        <Star className="w-3 h-3" /> Rate Driver
                      </button>
                    )}
                    <button onClick={() => toast.success(`Receipt for ${ride.id} downloaded!`)} className="flex items-center gap-1.5 text-xs border border-zinc-700 hover:border-orange-500/30 text-zinc-400 hover:text-orange-400 rounded-lg px-3 py-1.5 transition-colors">
                      <Download className="w-3 h-3" /> Receipt
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Rating modal */}
      {ratingModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setRatingModal(null)}>
          <div className="card max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <h3 className="font-display font-bold text-white text-xl mb-1">Rate Your Ride</h3>
            <p className="text-zinc-500 text-sm mb-6">How was your experience?</p>
            <div className="flex justify-center gap-3 mb-6">
              {[1,2,3,4,5].map(s => (
                <button key={s} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}
                  onClick={() => { setRatings(r => ({...r,[ratingModal!]:s})); setRatingModal(null); toast.success(`Rated ${s}★ — thanks!`); }}
                  className="transition-transform hover:scale-125">
                  <Star className={`w-10 h-10 transition-colors ${s<=(hover||0)?"fill-yellow-400 text-yellow-400":"text-zinc-700"}`} />
                </button>
              ))}
            </div>
            <button onClick={() => setRatingModal(null)} className="btn-ghost w-full justify-center text-sm">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
