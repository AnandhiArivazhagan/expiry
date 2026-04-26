import { motion } from 'motion/react';
import { Pill, User, Bell, Shield, HelpCircle, FileText, Moon, LogOut, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const navigate = useNavigate();

  const SettingToggle = ({ icon: Icon, label, sub, checked }: any) => (
    <div className="p-6 bento-card flex items-center justify-between group">
      <div className="flex gap-4">
        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="font-bold text-slate-900">{label}</p>
          <p className="text-xs text-slate-500 font-medium">{sub}</p>
        </div>
      </div>
      <div className={`w-14 h-8 rounded-full p-1 transition-all ${checked ? 'bg-brand' : 'bg-slate-200'}`}>
        <div className={`w-6 h-6 bg-white rounded-full transition-all ${checked ? 'translate-x-6' : ''}`}></div>
      </div>
    </div>
  );

  const SettingRow = ({ icon: Icon, label, sub, onClick }: any) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-5 bg-white rounded-2xl group hover:bg-slate-50 transition-all border border-border shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-brand group-hover:text-white transition-all">
          <Icon className="w-5 h-5" />
        </div>
        <div className="text-left">
          <p className="font-bold text-slate-900 text-sm">{label}</p>
          {sub && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{sub}</p>}
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 decoration-transparent transition-transform" />
    </button>
  );

  return (
    <div className="px-6 pb-12 space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
        <div className="space-y-1">
          <h2 className="font-bold text-3xl text-slate-900 tracking-tight">Configuration</h2>
          <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Global Terminal Settings</p>
        </div>
        <div className="flex items-center bg-green-50 px-4 py-2 rounded-xl border border-green-100 shadow-sm">
          <CheckCircle2 className="text-green-600 w-4 h-4 mr-2" />
          <span className="text-green-600 font-bold text-[10px] uppercase tracking-widest">Network Secure</span>
        </div>
      </header>

      {/* User Card */}
      <section className="flex items-center justify-between p-8 bg-slate-900 rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold tracking-tight">Jonathan Wick</h3>
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mt-1 underline decoration-brand underline-offset-4 decoration-2">Verified Patient ID: 001-992-X</p>
        </div>
        <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase hover:bg-brand transition-all active:scale-95">
          Edit Profile
        </button>
      </section>

      {/* Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SettingToggle icon={Moon} label="Stealth Mode" sub="Auto-dark at night" checked={true} />
        <SettingToggle icon={Bell} label="Priority Alerts" sub="High precision reminders" checked={true} />
      </div>

      {/* List Sections */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-bold text-slate-400 tracking-widest uppercase px-2">Encryption & Access</h3>
        <div className="space-y-3">
          <SettingRow icon={Shield} label="Cipher Protocol" sub="Last rotated 2 months ago" />
          <SettingRow icon={User} label="Biometric Node" sub="FaceID Active" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-bold text-slate-400 tracking-widest uppercase px-2">Resources</h3>
        <div className="space-y-3">
          <SettingRow icon={HelpCircle} label="Technical Support" />
          <SettingRow icon={FileText} label="Compliance Docs" />
        </div>
      </div>

      {/* Logout */}
      <div className="pt-8">
        <button 
          onClick={() => navigate('/login')}
          className="w-full py-5 bg-red-50 text-red-600 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-red-600 hover:text-white transition-all active:scale-95 shadow-sm border border-red-100"
        >
          <LogOut className="w-5 h-5" />
          Terminate Session
        </button>
        <p className="text-center text-[9px] text-slate-300 font-bold tracking-widest uppercase mt-8">LexiScan Core v4.2.0-STABLE</p>
      </div>
    </div>
  );
}
