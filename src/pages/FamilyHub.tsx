import { motion } from 'motion/react';
import { Share2, Plus, Calendar, Pill, CheckCircle2, Activity, AlertTriangle } from 'lucide-react';

export default function FamilyHub() {
  const members = [
    { name: 'Me', role: 'Primary Holder', active: true, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD17BQmxLs8bi6-U6Ckqa53gFiptRuqJr58r9jxy14Hlais-TApkGq5AQ77WU4Fprv4lJUUR-SasNwBVMZHQgwG2hcgJ58ciJRtWoMPlTVPMVQYNqvgT-a2mQLHahCLuxLksge7QlfqZ3Tqpz7gyDqxLzc3qgP96724PYNjYDM19u8AyY_v9MIBuF4Z3MOH_0FHqSLI-jQ1MHtJD4cJzgtU-9cqWJv9sFqM6GyRGH5YOn6oXMtIQEdRZG7liB0PEj16TFH1Z787' },
    { name: 'Robert', role: 'Father', alert: '1 Med Recall', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApeh-elA6ZLy1kL2PcW89UiuKdVxRA2Wt0BlHhkRwFFH7X-Zeu3TvMpm06BenRPUtB1usi75qaq74agrozQ7tS6-7B_so1pFp5DzB6dsmKDjB6jWDtS3KdSAz9R_pIgJHHFdW1fb3OtmR2CHEJ97SFYhVejmGCC3NdJ_OlJHmov_mJ6e5K5AcMgylski1pvTAxphZlFZ9druauhUEl1IztQkiyaD6Rj54ATpbBId1w5LWbvJrdEizBplBDsVREECNKZ48cUVE4' },
    { name: 'Elena', role: 'Mother', status: 'Healthy', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9ldG_LOZriYw1ssLKhzrt79cL9CfAASrQ36osYbwmrP5-076mzlOrSEhARuKvvJnrkDtgcZ1Hx9N-xoY7QnVeBfmlhqkeLeO-EYYLV1Xp2FNkGrS3xn3W_oYytmu9griQjV67OruHuVf31l3A5aIUz3NSJk1WF3mrnOmGPUNM8z83v_UjURkLjZ6N5_UjblGt-p8RUxWcfse-SpNaxR6m51A64FMGtove9sZh-hRAMPrTxM3o_cTzVHGRo5wpIgUSLmw4VByH' },
    { name: 'Leo', role: 'Child', status: 'Optimal', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIVmpnNXBK8_PIN2HVAafjYKAALXWSfTqHgKTuY95ZYxxgPTudfKTy0dowi4wSi6-FKDz42KifLjyTbll174Lv1NpA4DnMVm0sU3gZtQ7130SAW5IdSiWKBhNsVQokPeNoj45RsXzHUCN_iaAKner5_1YirZ8fVl66fZDR2RzKtsgF322-yq54Qo0FFWtUaaTDZojjuUAJfQiWnil7dB1Bw_i4_qM1IidHKNxElSTbJDNXrYr4-h9OVq5hwEMkZ9EC-R89dSVM' }
  ];

  return (
    <div className="px-6 pb-12 space-y-10">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-end gap-6 px-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">Family Hub</h2>
          <p className="text-slate-500 text-sm font-medium">LexiScan Multi-User Node v1.0</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 rounded-xl bg-white border border-border text-slate-600 font-bold text-[10px] uppercase tracking-widest hover:bg-slate-50 active:scale-95 transition-all">Emergency Override</button>
          <button className="px-5 py-2.5 rounded-xl bg-brand text-white font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-brand-hover active:scale-95 transition-all shadow-lg shadow-brand/20">
            <Share2 className="w-4 h-4" />
            Sync Records
          </button>
        </div>
      </header>

      {/* Member Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {members.map((member) => (
          <motion.button 
            key={member.name}
            whileHover={{ y: -4 }}
            className={`bento-card group flex flex-col items-center text-center ${
              member.active ? 'border-brand/40 ring-4 ring-brand/5' : ''
            }`}
          >
            <div className={`w-20 h-20 rounded-2xl mb-4 overflow-hidden border-2 p-1 ${member.active ? 'border-brand' : 'border-border'}`}>
              <img src={member.img} alt={member.name} className={`w-full h-full object-cover rounded-xl ${!member.active ? 'grayscale opacity-60' : ''}`} />
            </div>
            <h3 className={`font-bold text-lg ${member.active ? 'text-brand' : 'text-slate-900'}`}>{member.name}</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{member.role}</p>
            
            {member.alert && (
              <span className="mt-4 px-3 py-1 bg-red-500 text-white text-[9px] font-black uppercase tracking-widest rounded-lg">
                {member.alert}
              </span>
            )}
            {member.status && (
              <span className="mt-4 px-3 py-1 bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest rounded-lg">
                {member.status}
              </span>
            )}
          </motion.button>
        ))}
        <button className="bento-card border-dashed border-2 border-slate-300 flex flex-col items-center justify-center text-center hover:border-brand hover:bg-brand/5 group transition-all">
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-3 group-hover:bg-brand group-hover:text-white transition-colors">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-bold text-[10px] text-slate-400 uppercase tracking-widest group-hover:text-brand">Invite Member</span>
        </button>
      </section>

      {/* Profile Metrics Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 space-y-6">
          <div className="bg-slate-900 p-8 rounded-[2rem] text-white relative overflow-hidden shadow-2xl">
            <h3 className="text-2xl font-bold tracking-tight mb-8">System Health</h3>
            
            <div className="space-y-6 relative z-10">
              <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">Active Regimen</p>
                <div className="flex items-baseline justify-between">
                  <p className="text-4xl font-black">03</p>
                  <Pill className="text-brand w-6 h-6" />
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                <div className="flex justify-between items-end mb-3">
                  <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Adherence Cycle</p>
                  <p className="text-xs font-bold text-brand">75% COMPLETE</p>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 1.5 }}
                    className="h-full bg-brand rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]"
                  ></motion.div>
                </div>
              </div>
            </div>
          </div>

          <div className="bento-card">
            <h4 className="font-bold text-[10px] uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Calendar Node
            </h4>
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-border">
              <div className="bg-red-500 text-white w-12 h-12 rounded-xl flex flex-col items-center justify-center leading-none">
                <span className="text-[8px] font-black uppercase">Oct</span>
                <span className="text-lg font-black">12</span>
              </div>
              <div>
                <p className="font-bold text-sm text-slate-900">Physical Exam</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Clinic A-2</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 bento-card p-0 overflow-hidden">
          <div className="px-8 py-6 border-b border-border flex justify-between items-center bg-slate-50/50">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand border border-border">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 tracking-tight">Current Protocol</h3>
            </div>
            <button className="text-brand text-[10px] font-black uppercase tracking-widest hover:underline underline-offset-4">Log History</button>
          </div>

          <div className="p-6 space-y-3">
            {[
              { name: 'Lisinopril', dose: '10mg', time: '08:30', status: 'Verified' },
              { name: 'Amoxicillin', dose: '500mg', urgent: true, status: 'Failing' },
              { name: 'Vitamin D3', dose: '2000 IU', time: '08:35', status: 'Verified' }
            ].map((med, i) => (
              <div 
                key={i} 
                className={`p-4 rounded-xl flex items-center justify-between transition-all border ${
                  med.urgent ? 'bg-red-50 border-red-100 shadow-sm' : 'bg-white border-border'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${med.urgent ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-brand'}`}>
                    {med.urgent ? <AlertTriangle className="w-5 h-5" /> : <Pill className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{med.name}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{med.dose}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${med.urgent ? 'bg-red-500 text-white' : 'bg-slate-900 text-white'}`}>
                  {med.status}
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 bg-slate-50 border-t border-border mt-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <CheckCircle2 className="text-brand w-6 h-6" />
                <p className="text-sm font-bold text-slate-700">Adherence Index: <span className="text-slate-900 font-black ml-1">94% Optimal</span></p>
              </div>
              <button className="w-full sm:w-auto bg-slate-900 text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand transition-all shadow-lg active:scale-95">
                Generate Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
