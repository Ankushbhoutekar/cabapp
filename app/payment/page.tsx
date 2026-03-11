"use client";
import { useState } from "react";
import { CreditCard, Plus, Trash2, Check, Lock, TrendingUp, Zap, Download } from "lucide-react";
import toast from "react-hot-toast";
import { MOCK_RIDES, fmtCurrency, fmtDate } from "@/lib/data";

interface Card { id: string; brand: string; last4: string; expiry: string; isDefault: boolean; }

export default function PaymentPage() {
  const [cards, setCards] = useState<Card[]>([
    { id:"c1", brand:"Visa", last4:"4242", expiry:"12/26", isDefault:true },
    { id:"c2", brand:"Mastercard", last4:"5678", expiry:"08/25", isDefault:false },
  ]);
  const [payMethod, setPayMethod] = useState("card");
  const [showAdd, setShowAdd] = useState(false);
  const [num, setNum] = useState(""); const [exp, setExp] = useState(""); const [cvv, setCvv] = useState(""); const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  const txns = MOCK_RIDES.filter(r => r.status==="completed").map(r => ({ id:r.id, date:r.date, desc:`${r.pickup.split(",")[0]} → ${r.dropoff.split(",")[0]}`, amount:r.fare }));
  const totalSpent = txns.reduce((s,t) => s+t.amount, 0);

  const fmtNum = (v:string) => v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const fmtExp = (v:string) => { const c=v.replace(/\D/g,"").slice(0,4); return c.length>=2?c.slice(0,2)+"/"+c.slice(2):c; };

  const addCard = async () => {
    if(!num||!exp||!cvv||!name){toast.error("Please fill all fields");return;}
    setSaving(true); await new Promise(r=>setTimeout(r,1200)); setSaving(false);
    const last4 = num.replace(/\s/g,"").slice(-4);
    setCards(c => [...c,{ id:`c${Date.now()}`, brand:"Visa", last4, expiry:exp, isDefault:false }]);
    setShowAdd(false); setNum(""); setExp(""); setCvv(""); setName("");
    toast.success("Card added successfully!");
  };

  const setDefault = (id:string) => { setCards(c => c.map(x => ({...x,isDefault:x.id===id}))); toast.success("Default card updated"); };
  const remove = (id:string) => {
    if(cards.find(c=>c.id===id)?.isDefault){toast.error("Can't remove default card");return;}
    setCards(c=>c.filter(x=>x.id!==id)); toast.success("Card removed");
  };

  return (
    <div className="space-y-6 animate-fadeUp">
      <div>
        <h1 className="page-title">Payments</h1>
        <p className="page-sub">Manage cards, payment methods, and view transactions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[{label:"Total Spent",value:fmtCurrency(totalSpent),c:"text-orange-400",bg:"bg-orange-500/10"},{label:"This Month",value:fmtCurrency(1480),c:"text-blue-400",bg:"bg-blue-500/10"},{label:"Transactions",value:txns.length,c:"text-emerald-400",bg:"bg-emerald-500/10"}].map(s => (
          <div key={s.label} className="card">
            <div className={`font-display text-2xl font-bold ${s.c}`}>{s.value}</div>
            <div className="text-zinc-500 text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Payment methods */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-white text-lg">Payment Methods</h2>
            <button onClick={() => setShowAdd(v=>!v)} className="btn-secondary text-sm py-2"><Plus className="w-4 h-4" /> Add Card</button>
          </div>

          {/* Method toggle */}
          <div className="grid grid-cols-3 gap-2">
            {[{id:"card",lbl:"💳 Card"},{id:"upi",lbl:"📱 UPI"},{id:"cash",lbl:"💵 Cash"}].map(m => (
              <button key={m.id} onClick={() => setPayMethod(m.id)} className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${payMethod===m.id?"bg-orange-500/10 border-orange-500/30 text-orange-400":"border-zinc-700 text-zinc-500 hover:border-zinc-600"}`}>{m.lbl}</button>
            ))}
          </div>

          <div className="space-y-3">
            {cards.map(card => (
              <div key={card.id} className={`card flex items-center gap-4 transition-all ${card.isDefault?"border-orange-500/20 bg-orange-500/3":""}`}>
                <div className={`w-12 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0 ${card.brand==="Visa"?"bg-blue-700":"bg-red-700"}`}>{card.brand.slice(0,4).toUpperCase()}</div>
                <div className="flex-1">
                  <div className="font-medium text-white text-sm">{card.brand} •••• {card.last4}</div>
                  <div className="text-zinc-600 text-xs">Expires {card.expiry}{card.isDefault&&<span className="text-orange-400 ml-2">✓ Default</span>}</div>
                </div>
                <div className="flex items-center gap-2">
                  {!card.isDefault && <button onClick={()=>setDefault(card.id)} className="text-zinc-600 hover:text-orange-400 text-xs transition-colors">Set default</button>}
                  <button onClick={()=>remove(card.id)} className="text-zinc-700 hover:text-red-400 transition-colors p-1"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>

          {/* Add card form */}
          {showAdd && (
            <div className="card-orange space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold text-white">Add New Card</h3>
                <div className="flex items-center gap-1 text-zinc-500 text-xs"><Lock className="w-3 h-3" />Secured</div>
              </div>
              <div><label className="block text-zinc-500 text-xs mb-1.5">Card Number</label><input placeholder="1234 5678 9012 3456" value={num} onChange={e=>setNum(fmtNum(e.target.value))} className="input font-mono" maxLength={19} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-zinc-500 text-xs mb-1.5">Expiry</label><input placeholder="MM/YY" value={exp} onChange={e=>setExp(fmtExp(e.target.value))} className="input" maxLength={5} /></div>
                <div><label className="block text-zinc-500 text-xs mb-1.5">CVV</label><input placeholder="123" value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,"").slice(0,3))} className="input" maxLength={3} /></div>
              </div>
              <div><label className="block text-zinc-500 text-xs mb-1.5">Name on Card</label><input placeholder="John Doe" value={name} onChange={e=>setName(e.target.value)} className="input" /></div>
              <div className="flex gap-3">
                <button onClick={()=>setShowAdd(false)} className="btn-secondary flex-1 text-sm">Cancel</button>
                <button onClick={addCard} disabled={saving} className="btn-primary flex-1 text-sm">
                  {saving?<div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>:<><Zap className="w-4 h-4"/>Add Card</>}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Transactions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-white text-lg">Transactions</h2>
            <button onClick={()=>toast.success("Transactions exported!")} className="btn-ghost text-sm py-1.5"><Download className="w-4 h-4"/>Export</button>
          </div>
          <div className="space-y-3">
            {txns.map(t => (
              <div key={t.id} className="card-hover flex items-center gap-3">
                <div className="w-9 h-9 bg-orange-500/10 rounded-xl flex items-center justify-center flex-shrink-0"><CreditCard className="w-4 h-4 text-orange-400" /></div>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm font-medium truncate">{t.desc}</div>
                  <div className="text-zinc-600 text-xs">{fmtDate(t.date)}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-semibold text-white">{fmtCurrency(t.amount)}</div>
                  <span className="badge-green text-[10px]">Paid</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
