"use client";
import { useState, useEffect } from "react";
import { MapPin, Navigation, Check, ChevronRight, Clock, Star, Phone, AlertTriangle, Zap, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import MockMap from "@/components/maps/MockMap";
import { LOCATIONS, RIDE_TYPES, calcFare, fmtCurrency } from "@/lib/data";

type Step = "location" | "ridetype" | "confirm" | "tracking";

const MOCK_DRIVER = { name: "Ravi Kumar", avatar: "https://ui-avatars.com/api/?name=Ravi+Kumar&background=3b82f6&color=fff", rating: 4.9, vehicle: "Toyota Innova", plate: "DL 3C AB 1234", rides: 1245 };
const DIST = 14.5;

export default function BookingPage() {
  const [step, setStep] = useState<Step>("location");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [pickupSug, setPickupSug] = useState<string[]>([]);
  const [dropoffSug, setDropoffSug] = useState<string[]>([]);
  const [activeInput, setActiveInput] = useState<"pickup"|"dropoff"|null>(null);
  const [rideType, setRideType] = useState("Economy");
  const [payMethod, setPayMethod] = useState("card");
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [eta, setEta] = useState(5 * 60); // seconds

  const fare = calcFare(DIST, rideType);
  const discount = promoApplied ? Math.round(fare * 0.1) : 0;
  const total = fare - discount;

  const onLocationInput = (val: string, field: "pickup" | "dropoff") => {
    field === "pickup" ? setPickup(val) : setDropoff(val);
    const sug = val.length > 1 ? LOCATIONS.filter(l => l.toLowerCase().includes(val.toLowerCase())).slice(0, 4) : [];
    field === "pickup" ? setPickupSug(sug) : setDropoffSug(sug);
  };

  const pickSuggestion = (val: string, field: "pickup" | "dropoff") => {
    field === "pickup" ? (setPickup(val), setPickupSug([])) : (setDropoff(val), setDropoffSug([]));
    setActiveInput(null);
  };

  const applyPromo = () => {
    if (promoInput.toUpperCase() === "RIDE10") { setPromoApplied(true); toast.success("10% discount applied!"); }
    else toast.error("Invalid code. Try RIDE10");
  };

  const confirmRide = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1600));
    setLoading(false);
    setStep("tracking");
    toast.success("Driver confirmed! On the way 🚗");
  };

  const reset = () => { setStep("location"); setPickup(""); setDropoff(""); setPromoInput(""); setPromoApplied(false); setEta(5*60); };

  // countdown timer
  useEffect(() => {
    if (step !== "tracking") return;
    const t = setInterval(() => setEta(e => Math.max(0, e - 1)), 1000);
    return () => clearInterval(t);
  }, [step]);

  const fmtEta = (s: number) => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  const STEPS: Step[] = ["location","ridetype","confirm","tracking"];
  const stepIdx = STEPS.indexOf(step);

  return (
    <div className="space-y-6 animate-fadeUp">
      <div>
        <h1 className="page-title">Book a Ride</h1>
        <p className="page-sub">Fast matching with verified drivers</p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-1.5">
        {(["Location","Ride Type","Confirm","Tracking"] as string[]).map((label, i) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`flex items-center gap-1.5 ${i <= stepIdx ? "opacity-100" : "opacity-30"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${i < stepIdx ? "bg-orange-500 border-orange-500 text-white" : i === stepIdx ? "border-orange-500 text-orange-400 bg-orange-500/10" : "border-zinc-700 text-zinc-600"}`}>
                {i < stepIdx ? <Check className="w-3 h-3" /> : i + 1}
              </div>
              <span className={`text-xs hidden sm:block font-medium ${i === stepIdx ? "text-orange-400" : "text-zinc-600"}`}>{label}</span>
            </div>
            {i < 3 && <ChevronRight className="w-3 h-3 text-zinc-700 flex-shrink-0" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Left panel */}
        <div>
          {/* STEP 1 */}
          {step === "location" && (
            <div className="card space-y-4">
              <h2 className="font-display font-bold text-white text-lg">Where to?</h2>
              {/* Pickup */}
              <div className="relative">
                <div className="relative"><div className="absolute left-3.5 top-3.5 w-2.5 h-2.5 bg-orange-500 rounded-full" /><input value={pickup} onChange={e => onLocationInput(e.target.value,"pickup")} onFocus={() => setActiveInput("pickup")} placeholder="Pickup location..." className="input pl-9" /></div>
                {activeInput === "pickup" && pickupSug.length > 0 && (
                  <div className="absolute top-full left-0 right-0 z-20 bg-zinc-800 border border-zinc-700 rounded-xl mt-1 overflow-hidden shadow-xl">
                    {pickupSug.map(s => <button key={s} onClick={() => pickSuggestion(s,"pickup")} className="w-full text-left px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-700 hover:text-white flex items-center gap-2 transition-colors"><MapPin className="w-3 h-3 text-orange-400 flex-shrink-0" />{s}</button>)}
                  </div>
                )}
              </div>
              {/* Dropoff */}
              <div className="relative">
                <div className="relative"><div className="absolute left-3.5 top-3.5 w-2.5 h-2.5 bg-emerald-500 rounded-full" /><input value={dropoff} onChange={e => onLocationInput(e.target.value,"dropoff")} onFocus={() => setActiveInput("dropoff")} placeholder="Drop-off destination..." className="input pl-9" /></div>
                {activeInput === "dropoff" && dropoffSug.length > 0 && (
                  <div className="absolute top-full left-0 right-0 z-20 bg-zinc-800 border border-zinc-700 rounded-xl mt-1 overflow-hidden shadow-xl">
                    {dropoffSug.map(s => <button key={s} onClick={() => pickSuggestion(s,"dropoff")} className="w-full text-left px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-700 hover:text-white flex items-center gap-2 transition-colors"><Navigation className="w-3 h-3 text-emerald-400 flex-shrink-0" />{s}</button>)}
                  </div>
                )}
              </div>
              <button onClick={() => { if(!pickup||!dropoff){toast.error("Please enter both locations");return;} setStep("ridetype"); }} className="btn-primary w-full">Search Rides <ArrowRight className="w-4 h-4" /></button>
            </div>
          )}

          {/* STEP 2 */}
          {step === "ridetype" && (
            <div className="card space-y-4">
              <h2 className="font-display font-bold text-white text-lg">Choose Ride Type</h2>
              <div className="text-xs text-zinc-500">{pickup} → {dropoff} · Est. {DIST} km · ~28 min</div>
              <div className="space-y-3">
                {RIDE_TYPES.map(rt => {
                  const f = calcFare(DIST, rt.id);
                  const sel = rideType === rt.id;
                  return (
                    <button key={rt.id} onClick={() => setRideType(rt.id)} className={`w-full p-4 rounded-xl border-2 text-left transition-all ${sel ? "border-orange-500 bg-orange-500/5" : "border-zinc-700 hover:border-zinc-600"}`}>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{rt.emoji}</span>
                        <div className="flex-1">
                          <div className="flex justify-between mb-0.5">
                            <span className="font-semibold text-white text-sm">{rt.label}</span>
                            <span className="font-bold text-white">{fmtCurrency(f)}</span>
                          </div>
                          <div className="text-zinc-500 text-xs flex items-center gap-2">
                            <span>{rt.capacity}</span><span>·</span>
                            <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{rt.eta}</span><span>·</span>
                            <span>{rt.desc}</span>
                          </div>
                        </div>
                        {sel && <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0"><Check className="w-3 h-3 text-white" /></div>}
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep("location")} className="btn-secondary flex-1">Back</button>
                <button onClick={() => setStep("confirm")} className="btn-primary flex-1">Continue <ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === "confirm" && (
            <div className="card space-y-4">
              <h2 className="font-display font-bold text-white text-lg">Confirm Ride</h2>
              {/* Route */}
              <div className="bg-zinc-800 rounded-xl p-4 space-y-3">
                {[{dot:"bg-orange-500",lbl:"Pickup",val:pickup},{dot:"bg-emerald-500",lbl:"Drop-off",val:dropoff}].map(item => (
                  <div key={item.lbl} className="flex items-start gap-3">
                    <div className={`w-2.5 h-2.5 ${item.dot} rounded-full mt-1 flex-shrink-0`} />
                    <div><div className="text-zinc-500 text-[10px]">{item.lbl}</div><div className="text-white text-sm font-medium">{item.val}</div></div>
                  </div>
                ))}
              </div>
              {/* Fare breakdown */}
              <div className="bg-zinc-800 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-zinc-400">Ride type</span><span className="text-white">{rideType}</span></div>
                <div className="flex justify-between"><span className="text-zinc-400">Distance</span><span className="text-white">{DIST} km</span></div>
                <div className="flex justify-between"><span className="text-zinc-400">Base fare</span><span className="text-white">{fmtCurrency(fare)}</span></div>
                {promoApplied && <div className="flex justify-between"><span className="text-emerald-400">Promo (RIDE10)</span><span className="text-emerald-400">-{fmtCurrency(discount)}</span></div>}
                <div className="border-t border-zinc-700 pt-2 flex justify-between font-bold">
                  <span className="text-white">Total</span><span className="text-orange-400 text-base">{fmtCurrency(total)}</span>
                </div>
              </div>
              {/* Promo */}
              {!promoApplied && (
                <div className="flex gap-2">
                  <input value={promoInput} onChange={e => setPromoInput(e.target.value)} placeholder="Promo code (try RIDE10)" className="input flex-1" />
                  <button onClick={applyPromo} className="btn-secondary px-4 text-sm">Apply</button>
                </div>
              )}
              {/* Payment */}
              <div>
                <label className="block text-zinc-500 text-xs mb-2">Payment method</label>
                <div className="grid grid-cols-3 gap-2">
                  {[{id:"card",lbl:"💳 Card"},{id:"upi",lbl:"📱 UPI"},{id:"cash",lbl:"💵 Cash"}].map(p => (
                    <button key={p.id} onClick={() => setPayMethod(p.id)} className={`py-2 rounded-xl text-xs font-semibold border transition-all ${payMethod===p.id?"border-orange-500 bg-orange-500/10 text-orange-400":"border-zinc-700 text-zinc-500 hover:border-zinc-600"}`}>{p.lbl}</button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep("ridetype")} className="btn-secondary flex-1">Back</button>
                <button onClick={confirmRide} disabled={loading} className="btn-primary flex-1">
                  {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Zap className="w-4 h-4" /> Confirm</>}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Tracking */}
          {step === "tracking" && (
            <div className="card space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-white text-lg">{eta === 0 ? "🎉 Driver Arrived!" : "Driver On the Way"}</h2>
                <span className="badge-green flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />Live</span>
              </div>
              {/* Driver card */}
              <div className="bg-zinc-800 rounded-xl p-4 flex items-center gap-4">
                <img src={MOCK_DRIVER.avatar} alt={MOCK_DRIVER.name} className="w-14 h-14 rounded-xl border-2 border-orange-500" />
                <div className="flex-1">
                  <div className="font-semibold text-white">{MOCK_DRIVER.name}</div>
                  <div className="text-zinc-400 text-xs">{MOCK_DRIVER.vehicle} · {MOCK_DRIVER.plate}</div>
                  <div className="flex items-center gap-1 text-yellow-400 text-xs mt-0.5"><Star className="w-3 h-3 fill-yellow-400" />{MOCK_DRIVER.rating} · {MOCK_DRIVER.rides.toLocaleString()} rides</div>
                </div>
                <div className="text-right">
                  <div className="font-display font-bold text-orange-400 text-2xl">{fmtEta(eta)}</div>
                  <div className="text-zinc-600 text-xs">ETA</div>
                </div>
              </div>
              {/* Route */}
              <div className="space-y-1.5">
                {[{dot:"bg-orange-500",lbl:"Pickup",val:pickup},{dot:"bg-emerald-500",lbl:"Drop-off",val:dropoff}].map(item => (
                  <div key={item.lbl} className="flex items-start gap-2 text-xs"><div className={`w-2 h-2 ${item.dot} rounded-full mt-1 flex-shrink-0`} /><span className="text-zinc-500">{item.lbl}:</span><span className="text-zinc-300">{item.val}</span></div>
                ))}
              </div>
              <div className="flex items-center justify-between p-3 bg-zinc-800 rounded-xl text-sm">
                <span className="text-zinc-400">Total fare</span>
                <span className="font-bold text-white">{fmtCurrency(total)}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="btn-secondary text-sm py-2.5"><Phone className="w-4 h-4" /> Call Driver</button>
                <button onClick={() => { reset(); toast("Ride cancelled."); }} className="btn-danger text-sm py-2.5"><AlertTriangle className="w-4 h-4" /> Cancel</button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Map */}
        <div className="card p-0 overflow-hidden sticky top-8">
          <MockMap pickup={pickup || undefined} dropoff={dropoff || undefined} showDriver={step === "tracking"} height="460px" className="rounded-none" />
        </div>
      </div>
    </div>
  );
}
