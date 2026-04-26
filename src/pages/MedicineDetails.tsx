import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Minus, Plus, Pill, Save, UserPlus } from 'lucide-react';
import { useState } from 'react';

export default function MedicineDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const { extractedText, image } = (location.state as any) || { extractedText: '', image: '' };

  const [name, setName] = useState(extractedText?.split('\n')[0] || 'Unknown Medicine');
  const [quantity, setQuantity] = useState(24);
  const [mfd, setMfd] = useState('2023-11-15');
  const [exp, setExp] = useState('2025-11-15');

  return (
    <div className="px-6 pb-10 space-y-8">
      {/* Header */}
      <section className="px-2">
        <h2 className="font-bold text-3xl text-slate-900 tracking-tight mb-1">Verify Specs</h2>
        <p className="text-slate-500 text-sm font-medium uppercase tracking-widest text-[10px]">LexiScan Capture Engine Node</p>
      </section>

      {/* Form Card */}
      <div className="space-y-6">
        <div className="bento-card space-y-8">
          <div className="space-y-3">
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Identified Compound</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border border-border focus:ring-2 focus:ring-brand/20 focus:border-brand rounded-2xl py-4 px-6 text-slate-900 font-bold text-xl shadow-inner outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-3">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Manufacturing Node</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={mfd}
                  onChange={(e) => setMfd(e.target.value)}
                  className="w-full bg-slate-50 border border-border focus:ring-2 focus:ring-brand/20 focus:border-brand rounded-xl py-3.5 px-4 text-xs text-slate-900 font-bold outline-none"
                />
                <Calendar className="absolute right-3 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Terminal Expiry</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={exp}
                  onChange={(e) => setExp(e.target.value)}
                  className="w-full bg-slate-50 border border-border focus:ring-2 focus:ring-brand/20 focus:border-brand rounded-xl py-3.5 px-4 text-xs text-red-600 font-bold outline-none"
                />
                <Calendar className="absolute right-3 top-3 w-4 h-4 text-red-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Quantity */}
        <div className="bento-card">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Unit Count</label>
              <span className="text-[10px] text-slate-500 font-medium">Verified in current vault</span>
            </div>
            <div className="flex items-center bg-slate-50 rounded-2xl p-2 border border-border shadow-inner">
              <button 
                onClick={() => setQuantity(q => Math.max(0, q-1))}
                className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-slate-600 active:scale-90 transition-transform shadow-sm"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="px-8 text-2xl font-black text-slate-900 tracking-tighter">{quantity}</div>
              <button 
                onClick={() => setQuantity(q => q+1)}
                className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white active:scale-95 transition-all shadow-lg hover:bg-brand"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Member selection */}
        <div className="space-y-4">
          <div className="flex justify-between items-end px-2">
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Assign Node</label>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {[
              { id: 'myself', name: 'Identity 1', active: true, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsY_iJATckRXEoSS-K5bH-bTAH5Wc7i7x295OKzSDv3j6eUcELUuniHgHzCOSq5e8k5YItFa89wt-SGc1V7wjTEqQ_oROdcy07Blv--oRsRJEwNE8CgKAcFm9B8GvpqJzm4q-1sUVtVSF-43GG8wqL3CnyFzQwFgg_oX4aBDv9ebvE37sDINkoj6cp98SsGsfqe6pIgK_Z8lt7XtjYusQG3sDxTAtZ3r0E1uFzacQnc8Pu6c4YE8AkkVltISM9nnSrSGO4rB7V' },
              { id: 'robert', name: 'Identity 2', active: false, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrwQuU8YTS46EJzhUP10LUolIHDHT3F3Kv4gk09ACDcQPXWWs7ZWtcVILLC8fkikC7BxCwGxArdbAMFc6AysQps4QFeeypKuRSPkKwApdoU2dhoMif5dnH1u-Dai-ObK3gVPezTrPoo5y3cYIdUOd4kgaFII-WShEkRViwvUmhf3nxmvvoWVpM_nhBWUzHFd-f0vmqcft_h5OkJ60GKrwchr-Bav2GwnwnxyFrRuR0b_GfQS9S9iyEMeeQaF9cI5Oh21PsJjCW' },
              { id: 'elena', name: 'Identity 3', active: false, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx-oSZR-rLhSOAOm9uNPtVfcmab9MgK4wE1wKw_GyfnhSliv5WaRrE8jM4Rp75pl7Q8PhcbgWuwHUB_BOR5SeYmenWmrfa8JM1jiizqZv7mODUDQn2-L4Fu5bcqCbHeHpulrB83l9Sv2B9g9GSwT5WuKntpKtESd7J-5SdSEuterlWLh4_XJn8bLwHQMOWXg8YmTNZW_YTzv7Kgvskvk8nJSpo3wZTVx8OqYa7EZpDWcX_oxX2rJJFVPzuCghiejXzFkD_SdJI' },
            ].map(member => (
              <button 
                key={member.id}
                className={`flex-shrink-0 w-28 aspect-[4/5] bento-card p-3 flex flex-col items-center justify-center transition-all ${
                  member.active ? 'border-brand/40 ring-4 ring-brand/5 shadow-md' : 'opacity-60 grayscale'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl overflow-hidden mb-3 p-0.5 border ${member.active ? 'border-brand' : 'border-slate-200'}`}>
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover rounded-lg" />
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${member.active ? 'text-brand' : 'text-slate-900'}`}>{member.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* OCR Raw Preview */}
        <div className="bento-card bg-slate-900 text-slate-300 border-none overflow-hidden">
          <div className="flex justify-between items-center mb-4">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Source Extraction</label>
            <span className="text-[9px] font-mono text-brand">[RAW_SCAN_OK]</span>
          </div>
          <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 max-h-32 overflow-y-auto no-scrollbar">
            <p className="font-mono text-xs text-slate-400 whitespace-pre-wrap leading-relaxed">
              {extractedText || 'No clear identification nodes found in scan.'}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-8 space-y-6">
          <button 
            onClick={() => navigate('/')}
            className="w-full h-[72px] rounded-2xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center gap-3 shadow-2xl active:scale-95 transition-all hover:bg-brand"
          >
            <Save className="w-6 h-6" />
            <span>Commit to Vault</span>
          </button>
          <p className="text-center text-[9px] text-slate-400 px-12 leading-relaxed font-bold uppercase tracking-widest">
            Committing this data initiates secure storage and triggers the automated adherence protocol.
          </p>
        </div>
      </div>
    </div>
  );
}
