import { motion } from 'motion/react';
import { User, Mail, Lock, ShieldCheck, ArrowRight, Pill } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  return (
    <main className="bg-[#f8f9fa] min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] bg-[#76d6d5]/10 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-[10%] -left-[10%] w-[50%] h-[50%] bg-[#a3f69c]/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden lg:rounded-[3rem] bg-white lg:shadow-2xl min-h-[800px]">
        {/* Left Side - Brand Context */}
        <div className="hidden lg:flex flex-col justify-between p-16 bg-[#006565] relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD_BgPd5E71TCyPSMGVWbesfDqkpJfMflEvjjr4IYVRLA2SX6kwhh8Z1CMXXlHz3-DzCKr-BU42io5eOzY24nu1sYIP2XP56z7AFRGTq3tDjTShSNgI1gGI1Wp3uhbfn_I5NVQmOzyaBLMqTFQvnUvB8hqXcAvembxfL4aysg9R_OHdU5pnP7t4nSJiycGRfBcWj8jQv-G8H1uzk3vkKaNw_eSz6GsHkH1ZQRnr8NOw6N1lIFmem9cSTA9Y3La7T2VXNo7yAA6" 
              alt="Lab" 
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <Pill className="text-white w-6 h-6 fill-white" />
              </div>
              <h1 className="font-black text-white text-2xl tracking-tighter">Digital Apothecary</h1>
            </div>
          </div>
          <div className="relative z-10">
            <h2 className="font-bold text-5xl text-white leading-tight mb-6">Your health, <br />precisely managed.</h2>
            <p className="text-white/80 text-xl max-w-md font-medium leading-relaxed">Join our clinical sanctuary designed for intentional wellness and modern medication management.</p>
          </div>
          <div className="relative z-10 flex gap-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-[2rem] flex-1 border border-white/10 text-center">
              <span className="block font-black text-white text-3xl">24/7</span>
              <span className="text-white/60 text-[10px] font-black tracking-widest uppercase">Support</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-[2rem] flex-1 border border-white/10 text-center">
              <span className="block font-black text-white text-3xl">100%</span>
              <span className="text-white/60 text-[10px] font-black tracking-widest uppercase">Secure</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex flex-col justify-center items-center p-8 lg:p-20 bg-white">
          <div className="w-full max-w-md">
            <div className="mb-12 text-center lg:text-left">
              <h2 className="font-black text-4xl text-[#006565] tracking-tighter mb-2">Create Account</h2>
              <p className="text-[#3e4949] font-bold opacity-60 text-sm">Start your journey to better health management today.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); navigate('/'); }}>
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black tracking-widest text-[#3e4949] opacity-60 ml-1 uppercase">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#bdc9c8] w-5 h-5" />
                  <input className="w-full pl-12 pr-4 py-4 bg-[#f3f4f5] border-transparent rounded-2xl text-[#191c1d] placeholder-[#bdc9c8] focus:bg-white focus:ring-2 focus:ring-[#006565]/20 focus:border-[#006565] transition-all font-bold" placeholder="John Doe" type="text" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-black tracking-widest text-[#3e4949] opacity-60 ml-1 uppercase">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#bdc9c8] w-5 h-5" />
                  <input className="w-full pl-12 pr-4 py-4 bg-[#f3f4f5] border-transparent rounded-2xl text-[#191c1d] placeholder-[#bdc9c8] focus:bg-white focus:ring-2 focus:ring-[#006565]/20 focus:border-[#006565] transition-all font-bold" placeholder="john@example.com" type="email" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-black tracking-widest text-[#3e4949] opacity-60 ml-1 uppercase">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#bdc9c8] w-5 h-5" />
                    <input className="w-full pl-12 pr-4 py-4 bg-[#f3f4f5] border-transparent rounded-2xl text-[#191c1d] placeholder-[#bdc9c8] focus:bg-white focus:ring-2 focus:ring-[#006565]/20 focus:border-[#006565] transition-all font-bold" placeholder="••••••••" type="password" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-black tracking-widest text-[#3e4949] opacity-60 ml-1 uppercase">Confirm</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-[#bdc9c8] w-5 h-5" />
                    <input className="w-full pl-12 pr-4 py-4 bg-[#f3f4f5] border-transparent rounded-2xl text-[#191c1d] placeholder-[#bdc9c8] focus:bg-white focus:ring-2 focus:ring-[#006565]/20 focus:border-[#006565] transition-all font-bold" placeholder="••••••••" type="password" />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input type="checkbox" className="mt-1 w-5 h-5 rounded-lg border-[#bdc9c8] text-[#006565] focus:ring-[#006565]/20" />
                <label className="text-xs text-[#3e4949] font-bold opacity-60 leading-relaxed">
                  I agree to the <span className="text-[#006565] hover:underline cursor-pointer">Terms of Service</span> and <span className="text-[#006565] hover:underline cursor-pointer">Privacy Policy</span>.
                </label>
              </div>

              <button type="submit" className="w-full bg-[#006565] text-white font-black py-5 rounded-full shadow-2xl shadow-[#006565]/20 hover:opacity-90 active:scale-[0.98] transition-all mt-4 uppercase tracking-[0.2em] text-xs">
                Create Account
              </button>
            </form>

            <div className="mt-12 pt-8 border-t border-[#bdc9c8]/10 text-center">
              <p className="text-[#3e4949] text-sm font-bold opacity-60">
                Already have an account? 
                <Link className="text-[#006565] font-black hover:underline ml-1" to="/login">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center px-6">
        <p className="text-[10px] text-[#bdc9c8] font-black tracking-[0.3em] uppercase">Clinical Grade Security • HIPAA Compliant • Data Encrypted</p>
      </div>
    </main>
  );
}
