"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: "rider" | "driver";
  joinedDate: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: "rider" | "driver") => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Demo accounts pre-loaded
const DEMO_USERS: User[] = [
  { id: "u1", name: "Arjun Sharma", email: "rider@demo.com", phone: "+91 98765 43210", avatar: "https://ui-avatars.com/api/?name=Arjun+Sharma&background=f97316&color=fff&size=128", role: "rider", joinedDate: "2024-01-15" },
  { id: "u2", name: "Ravi Kumar", email: "driver@demo.com", phone: "+91 91234 56789", avatar: "https://ui-avatars.com/api/?name=Ravi+Kumar&background=3b82f6&color=fff&size=128", role: "driver", joinedDate: "2023-11-20" },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cabapp_user");
      if (saved) setUser(JSON.parse(saved));
    } catch {}
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 800));
    const found = DEMO_USERS.find(u => u.email === email.toLowerCase().trim());
    if (found && password.length >= 4) {
      setUser(found);
      localStorage.setItem("cabapp_user", JSON.stringify(found));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string, role: "rider" | "driver"): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1000));
    const newUser: User = {
      id: `u_${Date.now()}`,
      name, email, phone: "",
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=f97316&color=fff&size=128`,
      role,
      joinedDate: new Date().toISOString().split("T")[0],
    };
    setUser(newUser);
    localStorage.setItem("cabapp_user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("cabapp_user");
  };

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
