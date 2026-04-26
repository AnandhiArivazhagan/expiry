import { useState } from 'react';
import { Search, MapPin, Navigation, Phone, Filter, MoreVertical, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PharmacyMap() {
  const [selected, setSelected] = useState(0);

  const clinics = [
    { id: 1, name: 'MedPlus Apothecary', dist: '0.4 miles away', status: 'Open Now', badge: '24/7', color: 'text-[#1b6d24]', badgeBg: 'bg-[#a0f399]/30', x: '30%', y: '40%', activeBadge: true },
    { id: 2, name: 'Clinical Relief Pharmacy', dist: '1.2 miles away', status: 'Open Now', badge: 'Closes 10PM', color: 'text-[#1b6d24]', badgeBg: 'bg-[#f3f4f5]', x: '75%', y: '60%' },
    { id: 3, name: 'HealthCore Dispensary', dist: '2.5 miles away', status: 'Busy Hours', badge: 'Limited Stock', color: 'text-[#b3141c]', badgeBg: 'bg-[#ffdad6]', x: '45%', y: '70%', activeBadge: true },
  ];

  return (
    <div className="fixed inset-0 pt-20 pb-20 bg-[#f8f9fa] flex flex-col font-sans overflow-hidden">
      {/* Search Header */}
      <div className="absolute top-24 left-0 right-0 z-30 px-6 pointer-events-none">
        <div className="max-w-xl mx-auto flex gap-3 pointer-events-auto">
          <div className="flex-1 flex items-center bg-white/90 backdrop-blur-xl rounded-full px-5 py-3 shadow-xl border border-[#bdc9c8]/10 group transition-all focus-within:shadow-[#006565]/5">
            <Search className="w-5 h-5 text-[#006565]/60 mr-3" />
            <input 
              className="bg-transparent border-none focus:ring-0 w-full text-sm font-bold text-[#191c1d] placeholder-[#3e4949]/30 uppercase tracking-widest" 
              placeholder="Search clinics..." 
              type="text"
            />
          </div>
          <button className="w-12 h-12 flex items-center justify-center bg-white/90 backdrop-blur-xl rounded-full shadow-lg border border-[#bdc9c8]/10 text-[#006565] active:scale-95 transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Map Content */}
      <div className="flex-1 w-full bg-[#e1e3e4] relative overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 grayscale-[40%] opacity-50 contrast-125">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyGGCsZgOS0dgpRtcP_Njis8qzJyrWVblSLV2Shr_jHJP6sRsdzL0WpvqeHsvCIiB0Mi4hKaNP_QhpELuc7upfJv9tAjPUN83z9Nznm4wfRH-vJLEOlFY8TeR-eCzAemr0SWhnFn0UGetyiqTA9o8_nDA2T5MQewFse_yPrXpfAuqcf6kgZCynEfI-dpxx2zDZF7d18wUqBxJBmT8lDIAZp5zk-zmAnw5gvl3-Uq8Vk5UEn9wE-rEEMYwfeyUl4-iziFV-L4eV" 
            alt="Map"
            className="w-full h-full object-cover"
          />
        </div>

        {/* User Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <motion.div 
             animate={{ scale: [1, 1.2, 1], opacity: [1, 0.4, 1] }}
             transition={{ duration: 2, repeat: Infinity }}
             className="w-10 h-10 bg-[#006565]/20 rounded-full flex items-center justify-center"
          >
            <div className="w-4 h-4 bg-[#006565] rounded-full border-2 border-white shadow-lg"></div>
          </motion.div>
          <div className="mt-2 bg-[#006565] px-3 py-1 rounded-full shadow-lg backdrop-blur-md">
            <p className="text-[8px] font-black text-white tracking-[0.2em] uppercase">Current Location</p>
          </div>
        </div>

        {/* Clinic Markers */}
        {clinics.map((clinic, i) => (
          <motion.button
            key={clinic.id}
            onClick={() => setSelected(i)}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute z-20 group"
            style={{ left: clinic.x, top: clinic.y }}
          >
            <div className={`relative transition-transform duration-300 ${selected === i ? 'scale-125' : 'hover:scale-110'}`}>
              <div className={`w-12 h-12 rounded-2xl shadow-xl flex items-center justify-center border-2 ${selected === i ? 'bg-[#006565] border-[#93f2f2] text-white' : 'bg-white border-[#006565]/10 text-[#006565]'}`}>
                <MapPin className="w-6 h-6 fill-current" />
              </div>
              {clinic.activeBadge && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#a3f69c] rounded-full border-2 border-white shadow-sm"></div>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Horizontal Carousel */}
      <div className="absolute bottom-24 left-0 right-0 z-40 overflow-hidden">
        <motion.div 
          className="flex gap-4 px-6 no-scrollbar overflow-x-auto pb-4"
          drag="x"
          dragConstraints={{ left: -600, right: 0 }}
        >
          {clinics.map((clinic, i) => (
            <motion.div 
              key={clinic.id} 
              onClick={() => setSelected(i)}
              className={`min-w-[300px] bg-white rounded-[2.5rem] p-6 shadow-2xl border transition-all duration-300 mb-2 cursor-pointer ${
                selected === i ? 'border-[#006565] ring-4 ring-[#006565]/5' : 'border-[#bdc9c8]/10 opacity-70 scale-95'
              }`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <span className={`text-[9px] font-black uppercase tracking-[0.3em] ${clinic.color}`}>{clinic.status}</span>
                  <h3 className="font-black text-xl text-[#191c1d] tracking-tight">{clinic.name}</h3>
                  <p className="text-[10px] text-[#3e4949] opacity-40 font-black uppercase tracking-widest flex items-center gap-1.5 mt-2">
                    <Navigation className="w-3 h-3" /> {clinic.dist}
                  </p>
                </div>
                <div className={`${clinic.badgeBg} px-3 py-1.5 rounded-xl border border-black/5`}>
                  <span className="text-[10px] font-black text-[#191c1d] uppercase tracking-widest">{clinic.badge}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 bg-gradient-to-r from-[#006565] to-[#008080] text-white py-3.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-lg shadow-[#006565]/20 active:scale-95 transition-all">
                  Get Directions
                </button>
                <button className="w-12 h-12 border border-[#bdc9c8]/30 rounded-full flex items-center justify-center text-[#006565] hover:bg-[#006565]/5 transition-all">
                  <Phone className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
