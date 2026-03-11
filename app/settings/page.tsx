"use client";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Bell, Globe, Moon, Shield, Save, Camera } from "lucide-react";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { user } = useAuth();
  const [notif, setNotif] = useState({ rides:true, drivers:true, payments:true, promos:false });
  const [lang, setLang] = useState("English");
  const [currency, setCurrency] = useState("INR");
  const [dark, setDark] = useState(true);
  const [phone, setPhone] = useState(user?.phone || "");

  const Toggle = ({ on, toggle }: { on: boolean; toggle: () => void }) => (
    <button onClick={toggle} className={`toggle-track w-12 h-6 ${on?"bg-orange-500":"bg-zinc-700"}`}>
      <div className={`toggle-thumb left-0.5 ${on?"translate-x-6":""}`} />
    </button>
  );

  return (
    <div className="space-y-6 max-w-xl animate-fadeUp">
      <div>
        <h1 className="page-title">Settings</h1>
        <p className="page-sub">Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <div className="card space-y-5">
        <h2 className="font-display font-semibold text-white text-lg flex items-center gap-2"><Shield className="w-5 h-5 text-orange-400"/>Account</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <img src={user?.avatar} alt={user?.name} className="w-16 h-16 rounded-2xl border-2 border-zinc-700" />
            <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center border-2 border-zinc-900"><Camera className="w-3 h-3 text-white"/></button>
          </div>
          <div>
            <div className="font-semibold text-white text-lg">{user?.name}</div>
            <div className="text-zinc-400 text-sm">{user?.email}</div>
            <span className={`badge mt-1 ${user?.role==="rider"?"badge-orange":"badge-blue"} capitalize`}>{user?.role}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="block text-zinc-500 text-xs mb-1.5">Phone Number</label><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98765 43210" className="input"/></div>
          <div><label className="block text-zinc-500 text-xs mb-1.5">Emergency Contact</label><input placeholder="+91 88888 88888" className="input"/></div>
        </div>
      </div>

      {/* Notifications */}
      <div className="card space-y-4">
        <h2 className="font-display font-semibold text-white text-lg flex items-center gap-2"><Bell className="w-5 h-5 text-orange-400"/>Notifications</h2>
        {[
          {k:"rides",l:"Ride Status Updates",d:"Notified when ride status changes"},
          {k:"drivers",l:"Driver Arrival Alerts",d:"When driver is nearby"},
          {k:"payments",l:"Payment Confirmations",d:"Receipts and payment alerts"},
          {k:"promos",l:"Promotions & Offers",d:"Exclusive deals and promo codes"},
        ].map(({k,l,d}) => (
          <div key={k} className="flex items-center justify-between py-0.5">
            <div><div className="text-white text-sm font-medium">{l}</div><div className="text-zinc-600 text-xs">{d}</div></div>
            <Toggle on={notif[k as keyof typeof notif]} toggle={() => setNotif(n=>({...n,[k]:!n[k as keyof typeof n]}))} />
          </div>
        ))}
      </div>

      {/* Preferences */}
      <div className="card space-y-4">
        <h2 className="font-display font-semibold text-white text-lg flex items-center gap-2"><Globe className="w-5 h-5 text-orange-400"/>Preferences</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-zinc-500 text-xs mb-1.5">Language</label>
            <select value={lang} onChange={e=>setLang(e.target.value)} className="input">
              {["English","Hindi","Tamil","Telugu","Bengali","Marathi"].map(l=><option key={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-zinc-500 text-xs mb-1.5">Currency</label>
            <select value={currency} onChange={e=>setCurrency(e.target.value)} className="input">
              {["INR","USD","EUR","GBP"].map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="flex items-center justify-between py-0.5">
          <div className="flex items-center gap-2"><Moon className="w-4 h-4 text-zinc-400"/><span className="text-white text-sm font-medium">Dark Mode</span></div>
          <Toggle on={dark} toggle={() => setDark(v=>!v)} />
        </div>
      </div>

      {/* Danger zone */}
      <div className="card border-red-500/20 space-y-3">
        <h2 className="font-display font-semibold text-red-400 text-lg">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div><div className="text-white text-sm font-medium">Delete Account</div><div className="text-zinc-500 text-xs">Permanently delete your account</div></div>
          <button className="btn-danger text-sm py-2 px-4">Delete</button>
        </div>
      </div>

      <button onClick={() => toast.success("Settings saved!")} className="btn-primary">
        <Save className="w-4 h-4"/> Save Settings
      </button>
    </div>
  );
}
