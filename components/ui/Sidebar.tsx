"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Car, LayoutDashboard, MapPin, Clock, CreditCard, Settings, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import toast from "react-hot-toast";
import { clsx } from "clsx";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/booking", label: "Book a Ride", icon: MapPin },
  { href: "/driver", label: "Driver Mode", icon: Car },
  { href: "/history", label: "Ride History", icon: Clock },
  { href: "/payment", label: "Payments", icon: CreditCard },
];
const BOTTOM_NAV = [
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/support", label: "Help & Support", icon: HelpCircle },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    router.push("/");
  };

  return (
    <aside className="w-60 bg-zinc-900 border-r border-zinc-800 flex flex-col h-screen sticky top-0 flex-shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-zinc-800">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shadow-md shadow-orange-500/30">
            <Car className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-white text-lg">CabApp</span>
        </Link>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">Menu</p>
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link key={href} href={href} className={active ? "nav-link-active" : "nav-link"}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight className="w-3 h-3 opacity-50" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-3 border-t border-zinc-800 pt-3 space-y-0.5">
        {BOTTOM_NAV.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="nav-link">
            <Icon className="w-4 h-4" />{label}
          </Link>
        ))}
        <button onClick={handleLogout} className="nav-link w-full text-left text-red-500/70 hover:text-red-400 hover:bg-red-500/10">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      {/* User card */}
      {user && (
        <div className="px-3 pb-4">
          <div className="flex items-center gap-3 p-3 bg-zinc-800 rounded-xl border border-zinc-700">
            <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-white text-xs font-semibold truncate">{user.name}</div>
              <div className="text-zinc-500 text-[10px] truncate capitalize">{user.role}</div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
