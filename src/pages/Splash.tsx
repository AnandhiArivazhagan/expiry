import { motion } from 'motion/react';
import { Pill, ShieldCheck, Clock } from 'lucide-react';

export default function Splash() {
  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center bg-[#f8f9fa] px-8 overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#76d6d5]/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#a3f69c]/20 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mb-12 flex items-center justify-center"
        >
          <div className="absolute w-40 h-40 bg-white/60 backdrop-blur-xl rounded-full shadow-[0_12px_32px_rgba(0,106,106,0.06)] border border-[#bdc9c8]/15 scale-110"></div>
          <div className="relative w-32 h-32 flex items-center justify-center bg-gradient-to-br from-[#006565] to-[#008080] rounded-full shadow-lg shadow-[#006565]/20">
            <div className="flex flex-col items-center gap-1">
              <Pill className="text-white w-12 h-12 fill-white" />
              <div className="flex items-center gap-1">
                <Clock className="text-[#93f2f2] w-5 h-5" />
                <ShieldCheck className="text-[#a3f69c] w-5 h-5" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="text-center space-y-4 max-w-md">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-black text-4xl md:text-5xl text-[#006565] tracking-tighter leading-none"
          >
            Digital Apothecary
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="font-bold text-lg text-[#3e4949]/80 tracking-wide"
          >
            Smart Medicine Expiry Tracker
          </motion.p>
          
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="pt-6 flex flex-col items-center gap-4"
          >
            <div className="h-px w-12 bg-[#bdc9c8]/30"></div>
            <p className="text-[#3e4949] font-medium text-sm tracking-widest uppercase">
              Never miss a dose, never miss an expiry.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-16 w-48 h-1 bg-[#e7e8e9] rounded-full overflow-hidden">
        <motion.div 
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-full w-full bg-gradient-to-r from-[#006565] to-[#a3f69c] rounded-full"
        ></motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full opacity-40 mix-blend-multiply pointer-events-none">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXpEA3F1LrxVUV9MMutyCoV2Y5xNJhZm3t__eUZaN-Bi23b3JuJOn2dq1y4gOlID7FdmnJhxYedt6QEP66TnBt2OSELvdmLVeW-mFhij7QzLaH0vHwh_Q86jBnuOYs_QHN2O1Oi1eEsivseDuqmDFj9A_S2qEf_YSDyzVOH3MpnZq19TOpZbE1IP-m1BvGva4fQDR0nzNIw6-U-o53fCy7NbO-83BTBjV3Hwd4ImjLbHjL4OWwB453DfBZtqDiUzJpI1OOcqoi" 
          alt="bg" 
          className="w-full h-48 object-cover"
          style={{ maskImage: 'linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))' }}
        />
      </div>
    </main>
  );
}
