import React from 'react';
import { Search, Filter, Pill, Calendar, AlertCircle, Plus, Droplets, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Prescriptions() {
  const meds = [
    { id: 1, name: 'Amoxicillin 500mg', type: 'Antibiotic', dosage: '2x Daily', remaining: '4/12 tablets', percent: 33, expiry: 'Oct 12, 2023', status: 'Refill Required', urgent: true },
    { id: 2, name: 'Vitamin D3', type: 'Supplement', dosage: '1x Daily', remaining: '45/60 tablets', percent: 75, expiry: 'Jan 2025', status: null },
    { id: 3, name: 'Artificial Tears', type: 'Ophthalmic', dosage: 'As Needed', remaining: '8/10 ml', percent: 80, expiry: 'Aug 2024', status: null },
    { id: 4, name: 'Daily Multivitamin', type: 'Supplement', dosage: 'Morning', remaining: '2/30 days', percent: 6, expiry: 'Next Month', status: 'Low Stock', urgent: true },
  ];

  return (
    <div className="px-6 space-y-8 pb-10">
      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 bg-white rounded-2xl px-5 py-3.5 flex items-center gap-3 shadow-sm border border-border group focus-within:ring-2 focus-within:ring-brand/20 transition-all">
            <Search className="w-5 h-5 text-slate-400" />
            <input 
              className="bg-transparent border-none focus:ring-0 w-full text-slate-900 placeholder-slate-400 font-medium" 
              placeholder="Search vault..." 
              type="text"
            />
          </div>
          <button className="w-12 h-12 flex items-center justify-center bg-white rounded-2xl text-slate-500 shadow-sm border border-border hover:text-brand transition-all active:scale-95">
            <Filter className="w-5 h-5" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          {['All Meds', 'Expiring Soon', 'Low Stock', 'Vitamins'].map((filter, i) => (
            <button 
              key={filter}
              className={`px-5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                i === 0 ? 'bg-brand text-white shadow-lg shadow-brand/20' : 'bg-white text-slate-600 border border-border hover:bg-slate-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Med List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {meds.map((med) => (
          <motion.div 
            key={med.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: med.id * 0.1 }}
            className={`bento-card flex flex-col gap-6 relative overflow-hidden ${med.urgent ? 'border-red-200 bg-red-50/10' : ''}`}
          >
            {med.status && (
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-lg text-[10px] font-black tracking-widest uppercase ${med.urgent ? 'bg-red-500 text-white' : 'bg-slate-900 text-white'}`}>
                  {med.status}
                </span>
              </div>
            )}
            
            <div className="flex gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform ${med.urgent ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                <Pill className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-900 leading-tight pr-12">{med.name}</h3>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mt-1">{med.type} • {med.dosage}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Adherence Stock</span>
                <span className={`text-[10px] font-black uppercase tracking-widest ${med.urgent ? 'text-red-500' : 'text-brand'}`}>
                  {med.percent}% Healthy
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${med.percent}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={`h-full rounded-full ${med.urgent ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]' : 'bg-brand'}`}
                ></motion.div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <Calendar className={`w-4 h-4 text-slate-400`} />
                <span className={`text-[10px] font-bold uppercase tracking-widest text-slate-500`}>
                  {med.expiry}
                </span>
              </div>
              <button className={`text-[10px] font-black uppercase tracking-widest transition-colors ${med.urgent ? 'text-red-600 hover:text-red-700' : 'text-brand hover:text-brand-hover'}`}>
                Detail Report
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="fixed right-8 bottom-32 w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-2xl active:scale-95 transition-all z-40 group hover:bg-brand">
        <Plus className="w-8 h-8 group-hover:rotate-90 transition-transform" />
      </button>
    </div>
  );
}
