import { motion } from 'motion/react';
import { Pill, Mail, Lock, Eye, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  return (
    <main className="bg-[#f8f9fa] min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-[#008080]/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-[#a3f69c]/10 rounded-full blur-3xl -z-10"></div>
      
      <header className="mb-12 text-center w-full max-w-md">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-16 h-16 bg-[#008080]/10 rounded-2xl flex items-center justify-center shadow-lg border border-[#bdc9c8]/20">
            <Pill className="text-[#006565] w-8 h-8 fill-current" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-[#006565]">Digital Apothecary</h1>
            <p className="text-[#3e4949] font-bold mt-1 opacity-60">Precise care. Human touch.</p>
          </div>
        </motion.div>
      </header>

      <section className="w-full max-w-md space-y-8">
        <div className="space-y-4">
          <div className="group">
            <label className="block text-xs font-black uppercase tracking-widest text-[#3e4949] mb-2 ml-1 opacity-70">Medical ID or Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3e4949]/40 w-5 h-5" />
              <input 
                type="email" 
                placeholder="name@apothecary.care"
                className="w-full bg-white/60 backdrop-blur-md border-0 ring-1 ring-[#bdc9c8]/30 focus:ring-2 focus:ring-[#006565] rounded-2xl py-4 pl-12 pr-4 text-[#191c1d] placeholder-[#3e4949]/30 transition-all font-medium"
              />
            </div>
          </div>

          <div className="group">
            <div className="flex justify-between items-center mb-2 ml-1">
              <label className="text-xs font-black uppercase tracking-widest text-[#3e4949] opacity-70">Security Key</label>
              <button className="text-xs font-bold text-[#006565] hover:underline">Forgot Key?</button>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3e4949]/40 w-5 h-5" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/60 backdrop-blur-md border-0 ring-1 ring-[#bdc9c8]/30 focus:ring-2 focus:ring-[#006565] rounded-2xl py-4 pl-12 pr-4 text-[#191c1d] placeholder-[#3e4949]/30 transition-all font-medium"
              />
              <Eye className="absolute right-4 top-1/2 -translate-y-1/2 text-[#3e4949]/40 w-5 h-5 cursor-pointer hover:text-[#006565]" />
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="w-full bg-gradient-to-r from-[#006565] to-[#008080] text-white font-black py-5 rounded-full shadow-xl hover:shadow-[#006565]/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group uppercase tracking-widest text-sm"
        >
          <span>Login</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#bdc9c8]/20"></div>
          </div>
          <div className="relative flex justify-center text-[10px]">
            <span className="px-4 bg-[#f8f9fa] text-[#3e4949] font-black tracking-[0.2em] uppercase opacity-50">Clinical Auth</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-3 bg-white border border-[#bdc9c8]/10 hover:bg-[#f3f4f5] transition-colors py-4 rounded-2xl text-[#191c1d] font-bold text-xs uppercase tracking-wider">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWEF-erJIsSEMuwtnYXpDCSzxualL558AdQihQcAh5wSWEuBbqw2wFZZwhLw2_Aml4s0eul4sBQyE_HRT2G669PmjYcjL_hOGXljatpdQyjUgglktT94kGqA38o6Py0A6JAvHtS-MGgOdwGH0K2cdaH1b57j9ShdZhA2iTg-40x_paTpukMobkkn_6tAUJ8pKoUav6qN2cHbTKFp5d-n8Ss59WU_uJQoPRdf3G3BE8H-kP8D6rt6wR3TnI8B1wiaoYVQ7aHRVc" alt="G" className="w-5 h-5" />
            Google
          </button>
          <button className="flex items-center justify-center gap-3 bg-white border border-[#bdc9c8]/10 hover:bg-[#f3f4f5] transition-colors py-4 rounded-2xl text-[#191c1d] font-bold text-xs uppercase tracking-wider">
            Apple
          </button>
        </div>

        <footer className="text-center pt-8">
          <p className="text-[#3e4949] text-sm font-bold opacity-60">
            Don't have an account? 
            <Link to="/register" className="text-[#006565] font-black hover:underline ml-1">Sign Up</Link>
          </p>
        </footer>
      </section>
    </main>
  );
}
