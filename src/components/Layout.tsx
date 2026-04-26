import { LucideIcon, Home, Pill, Scan, FileText, Settings, Bell } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

const NavItem = ({ to, icon: Icon, label, active }: { to: string; icon: LucideIcon; label: string; active?: boolean }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex flex-col items-center justify-center px-4 py-2 rounded-xl transition-all duration-200 active:scale-90 ${
        isActive ? 'text-brand' : 'text-slate-400 hover:text-slate-200'
      }`
    }
  >
    <Icon className={`w-6 h-6 mb-1 ${active ? 'fill-brand/20' : ''}`} />
    <span className="text-[10px] font-bold tracking-widest uppercase">{label}</span>
  </NavLink>
);

export default function Layout() {
  const location = useLocation();
  const isScanPage = location.pathname === '/scan';

  return (
    <div className="bg-surface min-h-screen text-slate-900 font-sans selection:bg-brand/10">
      {/* Top Bar */}
      {!isScanPage && (
        <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-border bg-white p-0.5">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfRFT4ifJl8oe1MTOJSLgqnVqvlmiSI8hrhEVQAqxRLwH2kI4V6P6AiDGwmk5qhPT-wfwMdABhvvH11qhp7md41h5UEsuFNgVMR981cBPYPGfTGZDPWit8R3j4KdKvpUdFOZFNB2kVvwAFb9GmQOecnCGe3MIP95cR13sBE4kHrDcFTIeStTwFU6PCJeaztW1l4J2W9kLTYWkhahHg2cKpTKw04LuSiSZTjUlHSkYXyvtR5v5AGSAsN1jw4XwWjEB8-nprEInW" 
                alt="Profile"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <h1 className="font-bold text-slate-900 tracking-tight text-xl leading-none">
              Apothecary<span className="text-brand">.rx</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex bg-white px-4 py-2 rounded-full border border-border items-center gap-2 text-xs font-medium text-slate-600 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Engine Ready
            </div>
            <button className="text-slate-500 hover:text-brand transition-colors p-2 bg-white rounded-xl border border-border transition-all active:scale-95">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={`${!isScanPage ? 'pt-24 pb-32 max-w-7xl mx-auto' : ''}`}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Bottom Nav */}
      {!isScanPage && (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-50 bg-slate-900/90 backdrop-blur-xl flex justify-around items-center h-20 px-4 rounded-[2rem] shadow-2xl border border-white/5">
          <NavItem to="/" icon={Home} label="Home" active={location.pathname === '/'} />
          <NavItem to="/nearby" icon={Pill} label="Clinic" active={location.pathname === '/nearby'} />
          
          <NavLink to="/scan" className="relative -top-10">
            <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center text-white shadow-xl shadow-brand/20 active:scale-95 transition-all transform hover:rotate-6">
              <Scan className="w-8 h-8" />
            </div>
          </NavLink>

          <NavItem to="/prescriptions" icon={FileText} label="Vault" active={location.pathname === '/prescriptions'} />
          <NavItem to="/settings" icon={Settings} label="Ops" active={location.pathname === '/settings'} />
        </nav>
      )}
    </div>
  );
}
