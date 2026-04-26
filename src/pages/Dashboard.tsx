import { motion } from 'motion/react';
import { Pill, Calendar, UploadCloud, ChevronRight, Check, Lightbulb, Scan, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="px-6 space-y-8 pb-10">
      {/* Greeting */}
      <section className="flex justify-between items-end px-2">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Good morning, Jonathan
          </h1>
          <p className="text-slate-500 text-sm">LexiScan Engine v2.4 • Clinical Precision</p>
        </div>
      </section>

      {/* Main Bento Grid */}
      <main className="grid grid-cols-1 md:grid-cols-12 auto-rows-[160px] gap-5">
        {/* Large Stats Card */}
        <div className="md:col-span-12 lg:col-span-8 row-span-2 bento-card relative overflow-hidden bg-white">
          <div className="flex flex-col h-full">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Adherence Analytics
            </h4>
            <div className="flex-1 flex items-end justify-between">
              <div>
                <p className="text-6xl font-black text-slate-900 tracking-tighter">94%</p>
                <p className="text-sm font-semibold text-slate-500 mt-1">Monthly Medication Adherence</p>
              </div>
              <div className="hidden sm:flex gap-1 items-end h-24">
                {[40, 60, 30, 80, 95, 70, 94].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    className="w-8 bg-brand/10 hover:bg-brand rounded-t-lg transition-colors cursor-pointer"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Small Stats - Totals */}
        <div className="md:col-span-6 lg:col-span-4 row-span-1 bento-card bg-white items-center justify-center text-center">
          <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center text-brand mb-2">
            <Pill className="h-6 w-6" />
          </div>
          <p className="text-2xl font-bold text-slate-900">12 Active</p>
          <p className="text-xs text-slate-500 font-medium">Vault Records</p>
        </div>

        {/* Small Stats - Urgent */}
        <div className="md:col-span-6 lg:col-span-4 row-span-1 bento-card bg-red-50 border-red-100 items-center justify-center text-center">
          <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-600 mb-2">
            <Calendar className="h-6 w-6" />
          </div>
          <p className="text-2xl font-bold text-red-600">3 Expiring</p>
          <p className="text-xs text-red-500 font-medium tracking-tight">Actions Required</p>
        </div>

        {/* Reminders List */}
        <div className="md:col-span-12 lg:col-span-5 row-span-2 bento-card bg-slate-900 border-none text-slate-300">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
            <h4 className="font-mono text-xs uppercase tracking-widest text-slate-500">Today's Protocol</h4>
            <div className="flex gap-2 text-xs font-mono text-brand">
              [SYSTEM_OK]
            </div>
          </div>
          <div className="space-y-4 overflow-y-auto no-scrollbar max-h-48">
            {[
              { id: 1, name: 'Aspirin', time: '08:00', dose: '1 tab', status: 'Ready' },
              { id: 2, name: 'Metformin', time: '13:00', dose: '500mg', status: 'Pending' },
              { id: 3, name: 'Vitamin D3', time: '07:30', dose: '5000iu', status: 'Done', done: true },
            ].map((item) => (
              <div key={item.id} className="flex justify-between items-center group">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${item.done ? 'bg-green-500' : 'bg-brand'}`}></div>
                  <div>
                    <p className={`text-sm font-medium ${item.done ? 'text-slate-500 line-through' : 'text-slate-100'}`}>{item.name}</p>
                    <p className="text-[10px] font-mono text-slate-500 uppercase">{item.time} • {item.dose}</p>
                  </div>
                </div>
                {!item.done && (
                  <button className="px-3 py-1 bg-slate-800 hover:bg-brand text-[10px] font-bold rounded-lg transition-colors text-slate-100 uppercase tracking-widest">Mark</button>
                )}
              </div>
            ))}
          </div>
          <div className="mt-auto pt-6 flex gap-2">
            <button className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-[10px] font-bold uppercase tracking-widest">Export Rx</button>
            <button className="flex-1 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-[10px] font-bold uppercase tracking-widest text-white">Refill Map</button>
          </div>
        </div>

        {/* Insight/Flash Card */}
        <div className="md:col-span-12 lg:col-span-7 row-span-2 bento-card border-none bg-brand p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <h4 className="font-bold text-xl">Clinical Insight</h4>
            <p className="text-sm opacity-90 leading-relaxed max-w-[80%]">
              Taking Vitamin D with your largest meal can increase absorption by up to 50%.
            </p>
          </div>
          <div className="relative z-10 flex gap-4 mt-8">
            <div className="flex-1 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <span className="block font-black text-2xl">Daily</span>
              <span className="text-white/60 text-[10px] font-black tracking-widest uppercase">Frequency</span>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <span className="block font-black text-2xl">Pure</span>
              <span className="text-white/60 text-[10px] font-black tracking-widest uppercase">Grade A</span>
            </div>
          </div>
          <motion.div 
            animate={{ 
              rotate: [12, 18, 12],
              scale: [1, 1.05, 1]
            }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-12 -bottom-12 opacity-10"
          >
            <Lightbulb className="w-64 h-64" />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
