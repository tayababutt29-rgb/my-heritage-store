"use client";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] flex items-center justify-center pt-24 px-6">
      <div className="w-full max-w-md bg-[#EAE6DF] border border-neutral-300 p-8 md:p-10 shadow-md space-y-8">
        
        {/* Top Branding Header */}
        <div className="text-center space-y-2">
          <h1 className="text-xl font-serif font-bold tracking-[0.2em] text-[#1C1B1A]">CLIENT PORTAL</h1>
          <p className="text-[11px] tracking-widest text-neutral-500 uppercase font-medium">Eastern Edition Corporate Access</p>
        </div>

        {/* Business Form fields */}
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-[10px] tracking-widest text-neutral-500 uppercase font-bold block">Business Email Address</label>
            <input 
              type="email" 
              placeholder="client@company.com" 
              className="w-full bg-[#F0EDE6] border border-neutral-300 p-3 text-xs tracking-wide focus:outline-none focus:border-neutral-600 text-[#2C2A29] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[10px] tracking-widest text-neutral-500 uppercase font-bold block">Password</label>
              <a href="#" className="text-[9px] tracking-widest text-neutral-400 uppercase hover:text-black">Forgot?</a>
            </div>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-[#F0EDE6] border border-neutral-300 p-3 text-xs tracking-wide focus:outline-none focus:border-neutral-600 text-[#2C2A29] transition-colors"
            />
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full bg-[#1C1B1A] text-white py-4 text-xs tracking-widest uppercase font-medium hover:bg-neutral-800 transition-colors shadow-sm"
            >
              Authenticate Portal
            </button>
          </div>
        </form>

        {/* Informative Corporate Footer Notice */}
        <div className="border-t border-neutral-300 pt-4 text-center">
          <p className="text-[9px] text-neutral-500 leading-relaxed font-normal tracking-wide">
            This workspace contains private blueprints, ongoing spatial procurement configurations, and 3D architectural renders. Unauthorized access is strictly restricted.
          </p>
        </div>

      </div>
    </main>
  );
}