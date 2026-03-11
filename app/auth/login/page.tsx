"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Car, Eye, EyeOff, ArrowRight, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import toast from "react-hot-toast";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) { toast.success("Welcome back!"); router.push("/dashboard"); }
    else setError("Invalid email or password. Try the demo accounts below.");
  };

  const quickLogin = async (role: "rider" | "driver") => {
    setLoading(true);
    const e = role === "rider" ? "rider@demo.com" : "driver@demo.com";
    const ok = await login(e, "demo1234");
    setLoading(false);
    if (ok) { toast.success(`Logged in as demo ${role}!`); router.push("/dashboard"); }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Left */}
      <div className="hidden lg:flex flex-col justify-between flex-1 bg-zinc-900 border-r border-zinc-800 p-12 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-500/8 rounded-full blur-[120px]" />
        <Link href="/" className="flex items-center gap-2.5 relative z-10">
          <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
            <Car className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-white">CabApp</span>
        </Link>
        <div className="relative z-10 max-w-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold mb-6">
            🚗 50,000+ happy riders
          </div>
          <h1 className="font-display text-5xl font-bold text-white leading-tight mb-4">Welcome back to your rides</h1>
          <p className="text-zinc-400 leading-relaxed">Sign in to book rides, track drivers in real-time, and manage your payments — all in one place.</p>
          <div className="mt-8 space-y-3">
            {["Real-time driver tracking on map","Secure payments — card, UPI, cash","Complete ride history & receipts"].map(item => (
              <div key={item} className="flex items-center gap-3 text-zinc-300 text-sm">
                <div className="w-5 h-5 bg-orange-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
        <p className="text-zinc-700 text-sm relative z-10">© 2024 CabApp</p>
      </div>

      {/* Right */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-md mx-auto w-full">
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center"><Car className="w-4 h-4 text-white" /></div>
          <span className="font-display font-bold text-lg text-white">CabApp</span>
        </div>

        <div className="w-full max-w-sm">
          <h2 className="font-display text-3xl font-bold text-white mb-1">Sign in</h2>
          <p className="text-zinc-500 text-sm mb-8">Enter your credentials to continue</p>

          {/* Demo quick login */}
          <div className="mb-6 p-4 bg-zinc-800/60 border border-zinc-700 rounded-2xl">
            <p className="text-zinc-400 text-xs mb-3 font-medium">Quick demo login:</p>
            <div className="flex gap-2">
              <button onClick={() => quickLogin("rider")} className="flex-1 py-2 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold hover:bg-orange-500/20 transition-colors">
                🧑 Rider Demo
              </button>
              <button onClick={() => quickLogin("driver")} className="flex-1 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold hover:bg-blue-500/20 transition-colors">
                🚗 Driver Demo
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-zinc-800" /><span className="text-zinc-600 text-xs">or sign in manually</span><div className="flex-1 h-px bg-zinc-800" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-zinc-400 text-xs mb-1.5">Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="input" required />
            </div>
            <div>
              <label className="block text-zinc-400 text-xs mb-1.5">Password</label>
              <div className="relative">
                <input type={show ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="input pr-10" required />
                <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-3 text-zinc-500 hover:text-white transition-colors">
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />{error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><span>Sign In</span><ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center text-zinc-600 text-sm mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/auth/register" className="text-orange-400 hover:text-orange-300 font-medium">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
