"use client";
import { useState } from "react";
import { MessageCircle, Phone, Mail, ChevronDown, ChevronUp, Send, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

const FAQS = [
  { q:"How do I cancel a ride?", a:"Go to the booking page and tap 'Cancel Ride'. Free cancellations within 2 minutes. A ₹50 fee applies after that." },
  { q:"What payment methods are accepted?", a:"We accept all major credit/debit cards, UPI (Google Pay, PhonePe, Paytm), and cash on select rides." },
  { q:"How do I contact my driver?", a:"Once a ride is confirmed, a 'Call Driver' button appears on the tracking screen. You can call them directly." },
  { q:"I left something in the car — what do I do?", a:"Go to Ride History, select the trip, and tap 'Report Lost Item'. We'll connect you with your driver." },
  { q:"How are fares calculated?", a:"Fares are based on distance, ride type (Economy/Premium/SUV), and surge pricing during peak hours." },
  { q:"How do driver ratings work?", a:"After each ride, you can rate your driver 1–5 stars. Drivers with high ratings get priority on new requests." },
];

export default function SupportPage() {
  const [open, setOpen] = useState<number|null>(null);
  const [category, setCategory] = useState("");
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    if(!category||!msg){toast.error("Please fill all fields");return;}
    setSubmitted(true); toast.success("Ticket submitted! We'll respond within 24 hours.");
  };

  return (
    <div className="space-y-8 max-w-2xl animate-fadeUp">
      <div>
        <h1 className="page-title">Help & Support</h1>
        <p className="page-sub">We're here 24/7 — pick how you'd like to reach us</p>
      </div>

      {/* Quick contact */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {icon:MessageCircle,label:"Live Chat",detail:"Replies in ~2 min",c:"text-blue-400",bg:"bg-blue-500/10"},
          {icon:Phone,label:"Call Us",detail:"1800-123-4567",c:"text-emerald-400",bg:"bg-emerald-500/10"},
          {icon:Mail,label:"Email",detail:"support@cabapp.com",c:"text-orange-400",bg:"bg-orange-500/10"},
        ].map(({icon:Icon,label,detail,c,bg}) => (
          <button key={label} className="card-hover text-left" onClick={() => toast(`Opening ${label}...`)}>
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}><Icon className={`w-5 h-5 ${c}`}/></div>
            <div className="font-semibold text-white text-sm">{label}</div>
            <div className="text-zinc-500 text-xs mt-0.5">{detail}</div>
          </button>
        ))}
      </div>

      {/* FAQs */}
      <div className="card space-y-2">
        <h2 className="font-display font-bold text-white text-lg mb-4">Frequently Asked Questions</h2>
        {FAQS.map((faq,i) => (
          <div key={i} className="border border-zinc-800 rounded-xl overflow-hidden">
            <button onClick={() => setOpen(open===i?null:i)} className="w-full flex items-center justify-between p-4 text-left hover:bg-zinc-800/50 transition-colors">
              <span className="text-white font-medium text-sm pr-4">{faq.q}</span>
              {open===i?<ChevronUp className="w-4 h-4 text-zinc-500 flex-shrink-0"/>:<ChevronDown className="w-4 h-4 text-zinc-500 flex-shrink-0"/>}
            </button>
            {open===i && <div className="px-4 pb-4 text-zinc-400 text-sm leading-relaxed border-t border-zinc-800 pt-3">{faq.a}</div>}
          </div>
        ))}
      </div>

      {/* Submit ticket */}
      {!submitted ? (
        <div className="card space-y-4">
          <h2 className="font-display font-bold text-white text-lg">Submit a Ticket</h2>
          <div>
            <label className="block text-zinc-500 text-xs mb-1.5">Issue Category</label>
            <select value={category} onChange={e=>setCategory(e.target.value)} className="input">
              <option value="">Select a category...</option>
              {["Payment Issue","Ride Problem","Driver Complaint","App Bug","Lost Item","Account Issue","Other"].map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-zinc-500 text-xs mb-1.5">Describe your issue</label>
            <textarea rows={4} value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Tell us what happened..." className="input resize-none" />
          </div>
          <button onClick={submit} className="btn-primary"><Send className="w-4 h-4"/>Submit Ticket</button>
        </div>
      ) : (
        <div className="card text-center py-12">
          <CheckCircle className="w-14 h-14 text-emerald-400 mx-auto mb-4"/>
          <h3 className="font-display font-bold text-white text-xl mb-2">Ticket Submitted!</h3>
          <p className="text-zinc-400 text-sm">We'll respond within 24 hours.<br/>Ticket #{Math.random().toString(36).slice(2,8).toUpperCase()}</p>
          <button onClick={()=>setSubmitted(false)} className="btn-secondary mt-6 text-sm">Submit Another</button>
        </div>
      )}
    </div>
  );
}
