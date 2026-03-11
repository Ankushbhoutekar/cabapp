"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Car, Eye, EyeOff, ArrowRight, User, Briefcase } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"rider" | "driver">("rider");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    setLoading(true);
    await register(name, email, password, role);
    setLoading(false);
    toast.success("Account created! Welcome to CabApp 🎉");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between flex-1 bg-zinc-900 border-r border-zinc-800 p-12 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-500/8 rounded-full blur-[100px]" />
        <Link href="/" className="flex items-center gap-2.5 relative z-10">
          <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center"><Car className="w-5 h-5 text-white" /></div>
          <span className="font-display font-bold text-xl text-white">CabApp</span>
        </Link>
        <div className="relative z-10 max-w-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-6">✨ Free to join — no credit card</div>
          <h1 className="font-display text-5xl font-bold text-white leading-tight mb-4">Start riding or driving today</h1>
          <p className="text-zinc-400 leading-relaxed">Join CabApp and enjoy safe, affordable rides — or earn money as a verified driver.</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[["50K+","Riders"],["2K+","Drivers"],["4.9★","Rating"],["100+","Cities"]].map(([v,l]) => (
              <div key={l} className="bg-zinc-800/60 border border-zinc-700/50 rounded-xl p-4">
                <div className="font-display text-2xl font-bold text-orange-400">{v}</div>
                <div className="text-zinc-500 text-xs mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-zinc-700 text-sm relative z-10">© 2024 CabApp</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center"><Car className="w-4 h-4 text-white" /></div>
          <span className="font-display font-bold text-lg text-white">CabApp</span>
        </div>

        <div className="w-full max-w-sm">
          <h2 className="font-display text-3xl font-bold text-white mb-1">Create account</h2>
          <p className="text-zinc-500 text-sm mb-8">Join thousands of happy riders and drivers</p>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setRole("rider")}
              className={`flex flex-col items-center gap-2 py-4 rounded-xl border-2 transition-all ${role === "rider" ? "border-orange-500 bg-orange-500/5" : "border-zinc-700 hover:border-zinc-600"}`}
            >
              <User className={`w-5 h-5 ${role === "rider" ? "text-orange-400" : "text-zinc-500"}`} />
              <span className={`text-sm font-semibold ${role === "rider" ? "text-orange-400" : "text-zinc-400"}`}>Rider</span>
              <span className="text-zinc-600 text-xs">Book rides</span>
            </button>
            <button
              type="button"
              onClick={() => setRole("driver")}
              className={`flex flex-col items-center gap-2 py-4 rounded-xl border-2 transition-all ${role === "driver" ? "border-blue-500 bg-blue-500/5" : "border-zinc-700 hover:border-zinc-600"}`}
            >
              <Briefcase className={`w-5 h-5 ${role === "driver" ? "text-blue-400" : "text-zinc-500"}`} />
              <span className={`text-sm font-semibold ${role === "driver" ? "text-blue-400" : "text-zinc-400"}`}>Driver</span>
              <span className="text-zinc-600 text-xs">Earn money</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-zinc-400 text-xs mb-1.5">Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" className="input" required />
            </div>
            <div>
              <label className="block text-zinc-400 text-xs mb-1.5">Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="input" required />
            </div>
            <div>
              <label className="block text-zinc-400 text-xs mb-1.5">Password</label>
              <div className="relative">
                <input type={show ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 6 characters" className="input pr-10" required minLength={6} />
                <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-3 text-zinc-500 hover:text-white transition-colors">
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><span>Create Account</span><ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center text-zinc-600 text-sm mt-6">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-orange-400 hover:text-orange-300 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
