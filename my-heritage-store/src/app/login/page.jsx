"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Login kamyab hone par Home Page par redirect karega
        router.push('/'); 
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Server connection error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] flex items-center justify-center pt-24 px-6">
      <div className="w-full max-w-md bg-[#EAE6DF] border border-neutral-300 p-8 md:p-10 shadow-md space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-xl font-serif font-bold tracking-[0.2em] text-[#1C1B1A]">CLIENT PORTAL</h1>
          <p className="text-[11px] tracking-widest text-neutral-500 uppercase font-medium">Eastern Edition Corporate Access</p>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          {error && <p className="text-red-600 text-[10px] text-center font-bold">{error}</p>}
          
          <div className="space-y-1">
            <label className="text-[10px] tracking-widest text-neutral-500 uppercase font-bold block">Business Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@company.com" 
              className="w-full bg-[#F0EDE6] border border-neutral-300 p-3 text-xs tracking-wide focus:outline-none focus:border-neutral-600 transition-colors"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[10px] tracking-widest text-neutral-500 uppercase font-bold block">Password</label>
            </div>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-[#F0EDE6] border border-neutral-300 p-3 text-xs tracking-wide focus:outline-none focus:border-neutral-600 transition-colors"
            />
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#1C1B1A] text-white py-4 text-xs tracking-widest uppercase font-medium hover:bg-neutral-800 transition-colors shadow-sm disabled:opacity-50"
            >
              {loading ? "AUTHENTICATING..." : "AUTHENTICATE PORTAL"}
            </button>
          </div>
        </form>

        <div className="border-t border-neutral-300 pt-4 text-center">
          <p className="text-[9px] text-neutral-500 leading-relaxed font-normal tracking-wide">
            This workspace contains private blueprints, ongoing spatial procurement configurations, and 3D architectural renders. Unauthorized access is strictly restricted.
          </p>
        </div>
      </div>
    </main>
  );
}