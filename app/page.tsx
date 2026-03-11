"use client";
import Link from "next/link";
import { Car, MapPin, Shield, Zap, Star, Clock, ArrowRight, CheckCircle, Navigation } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-black/80 backdrop-blur-xl border-b border-zinc-800/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Car className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">CabApp</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/auth/login" className="btn-ghost text-sm py-2">Sign In</Link>
            <Link href="/auth/register" className="btn-primary text-sm py-2 px-4">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-orange-500/6 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-32 right-20 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold mb-8 animate-fadeUp">
            <Zap className="w-3 h-3" /> No signup required — try demo instantly
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-6 animate-fadeUp" style={{ animationDelay: "0.05s" }}>
            Your Ride,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400">On Demand</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed animate-fadeUp" style={{ animationDelay: "0.1s" }}>
            Book rides in seconds. Real-time tracking, secure payments, and verified drivers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fadeUp" style={{ animationDelay: "0.15s" }}>
            <Link href="/auth/login" className="btn-primary text-base px-8 py-3.5">
              Book a Ride <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/auth/register" className="btn-secondary text-base px-8 py-3.5">
              <Car className="w-4 h-4" /> Become a Driver
            </Link>
          </div>
          <p className="text-zinc-600 text-sm mt-5 animate-fadeUp" style={{ animationDelay: "0.2s" }}>
            Demo: <span className="text-zinc-400">rider@demo.com</span> or <span className="text-zinc-400">driver@demo.com</span> — password: <span className="text-zinc-400">demo1234</span>
          </p>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto mt-16 animate-fadeUp" style={{ animationDelay: "0.25s" }}>
            {[["50K+","Riders"],["2K+","Drivers"],["4.9★","Rating"]].map(([v,l]) => (
              <div key={l} className="text-center">
                <div className="font-display text-2xl font-bold text-orange-400">{v}</div>
                <div className="text-zinc-600 text-xs mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP PREVIEW */}
      <section className="px-6 py-8 max-w-4xl mx-auto">
        <div className="card bg-zinc-900/80 border-zinc-800 p-5 rounded-3xl">
          {/* Mock map */}
          <div className="mock-map rounded-2xl h-60 mb-4 relative">
            {[22,50,75].map(p => <div key={p} className="road-h" style={{top:`${p}%`}} />)}
            {[28,55,78].map(p => <div key={p} className="road-v" style={{left:`${p}%`}} />)}
            {/* Pickup pin */}
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-orange-500 rounded-full border-2 border-white shadow-xl shadow-orange-500/50 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div className="absolute top-full mt-1 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap">Connaught Place</div>
            </div>
            {/* Dropoff pin */}
            <div className="absolute top-2/3 left-[65%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-1">
              <div className="w-7 h-7 bg-emerald-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <Navigation className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="absolute top-full mt-1 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap">IGI Airport</div>
            </div>
            {/* Driver dot with pulse */}
            <div className="absolute top-[42%] left-[40%] z-10">
              <div className="relative">
                <div className="w-4 h-4 bg-orange-500 rounded-full border-2 border-white z-10 relative animate-carMove" />
                <div className="absolute inset-0 bg-orange-500 rounded-full animate-pulseRing opacity-25" />
              </div>
            </div>
            {/* ETA pill */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-black/85 backdrop-blur rounded-xl px-4 py-2.5">
              <div>
                <div className="text-white text-sm font-semibold">Driver arriving in 4 min</div>
                <div className="text-zinc-400 text-xs">Ravi • Toyota Innova • DL 3C AB 1234</div>
              </div>
              <div className="text-orange-400 font-bold text-lg">₹580</div>
            </div>
          </div>
          {/* Quick input bar */}
          <div className="flex gap-3">
            <div className="flex-1 bg-zinc-800 rounded-xl px-4 py-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-orange-400 flex-shrink-0" />
              <span className="text-zinc-400 text-sm">Where do you want to go?</span>
            </div>
            <Link href="/auth/login" className="btn-primary text-sm py-3 px-4">Book Now</Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-white mb-3">Everything in One App</h2>
          <p className="text-zinc-500">From booking to destination — seamlessly</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: <MapPin className="w-5 h-5 text-orange-400" />, bg: "bg-orange-500/10", title: "Real-Time Tracking", desc: "Watch your driver move live on the map with accurate ETA updates." },
            { icon: <Shield className="w-5 h-5 text-blue-400" />, bg: "bg-blue-500/10", title: "Verified Drivers", desc: "All drivers are background-checked. SOS button available during every trip." },
            { icon: <Zap className="w-5 h-5 text-yellow-400" />, bg: "bg-yellow-500/10", title: "Instant Matching", desc: "Get matched with the nearest driver in under 60 seconds." },
            { icon: <Clock className="w-5 h-5 text-purple-400" />, bg: "bg-purple-500/10", title: "Ride Scheduling", desc: "Book rides in advance. Set your time and a driver will be ready." },
            { icon: <Star className="w-5 h-5 text-emerald-400" />, bg: "bg-emerald-500/10", title: "Ratings & Reviews", desc: "Rate your experience. Great drivers earn more with consistent ratings." },
            { icon: <Car className="w-5 h-5 text-red-400" />, bg: "bg-red-500/10", title: "Multiple Ride Types", desc: "Choose Economy, Premium or SUV based on your needs and budget." },
          ].map(f => (
            <div key={f.title} className="card-hover group">
              <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>{f.icon}</div>
              <h3 className="font-display font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-16 border-t border-zinc-900 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-white mb-3">3 Easy Steps</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { n: "01", t: "Enter Location", d: "Pick your pickup and drop-off. We calculate the best route instantly." },
            { n: "02", t: "Get Matched", d: "We find the nearest verified driver. Accept happens in seconds." },
            { n: "03", t: "Ride & Pay", d: "Travel safely, pay with card, UPI, or cash. Receipt sent instantly." },
          ].map(s => (
            <div key={s.n} className="text-center">
              <div className="font-display text-6xl font-extrabold text-orange-500/15 mb-4 leading-none">{s.n}</div>
              <h3 className="font-display font-bold text-white text-xl mb-2">{s.t}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 max-w-2xl mx-auto text-center">
        <div className="card-orange p-10">
          <h2 className="font-display text-4xl font-bold text-white mb-3">Ready to Ride?</h2>
          <p className="text-zinc-400 mb-8">No credit card required. Start with our demo account.</p>
          <Link href="/auth/login" className="btn-primary text-base px-8 py-3.5 inline-flex">
            Start Riding Now <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="flex items-center justify-center gap-5 mt-6 text-xs text-zinc-600">
            {["Free to use","No API keys","Works offline"].map(t => (
              <span key={t} className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-emerald-500" />{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 px-6 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-orange-500 rounded-md flex items-center justify-center">
              <Car className="w-3 h-3 text-white" />
            </div>
            <span className="font-display font-bold text-white">CabApp</span>
          </div>
          <p className="text-zinc-600 text-sm">© 2024 CabApp · Built with Next.js</p>
        </div>
      </footer>
    </div>
  );
}
