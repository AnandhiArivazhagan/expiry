import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Flashlight, Camera, Image as ImageIcon, History, Scan as ScanIcon, CheckCircle, Loader2 } from 'lucide-react';
import { extractTextFromImage } from '../services/geminiService';

export default function Scan() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setError(null);
    setIsSuccess(false);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      try {
        const text = await extractTextFromImage(base64);
        // Successful extraction feedback
        setIsSuccess(true);
        setTimeout(() => {
          setIsProcessing(false);
          setIsSuccess(false);
          navigate('/medicine-details', { state: { extractedText: text, image: base64 } });
        }, 1200);
      } catch (err: any) {
        setError(err.message || 'Analysis failed. Please try a clearer photo.');
        setIsProcessing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black text-white font-sans overflow-hidden">
      {/* Camera Viewport Placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEA346dVT0Q218T19d6dENCr-miREtGlXLgOvABm0KQP5dRJigM5ez1hT7OE87uJSK6D87Qtl0GpLtrz819rxwbMbIZQ4xU2V5MbCiz8gQIF_UIj5Sr4CMFp8E8YSd_j8q4m4RplanaHmxiJbl2c2v3qAz8ob8vNlBzVv7rawcxhU0TahdmvATqfmgO9j1xi9vxjLjs_h1ma09AVTjDD9yWcnwEMMieXSSzVhk0zSVvCzcd4X_3RrI2Y9-9u46jbDJHR65dTfL" 
          alt="Camera view" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      {/* UI Overlay */}
      <div className="relative z-10 h-full flex flex-col pointer-events-none">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-6 py-6 pointer-events-auto">
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 flex items-center justify-center bg-black/30 backdrop-blur-md rounded-full text-white active:scale-90 transition-transform"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="bg-black/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            <p className="text-white text-sm font-medium tracking-wide">Scanning Medicine</p>
          </div>
          <button className="w-12 h-12 flex items-center justify-center bg-black/30 backdrop-blur-md rounded-full text-white active:scale-90 transition-transform">
            <Flashlight className="w-6 h-6" />
          </button>
        </header>

        {/* Main Scanning Area */}
        <main className="flex-grow flex flex-col items-center justify-center relative">
          <div className="mb-8 px-8 text-center pointer-events-auto">
            <h2 className="text-white font-bold text-xl leading-tight tracking-tight drop-shadow-md">
              Place medicine strip or bottle<br />within the frame
            </h2>
          </div>

          {/* Scanner Frame */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 pointer-events-auto flex items-center justify-center">
            {/* Corners */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[#93f2f2] rounded-tl-3xl"></div>
            <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-[#93f2f2] rounded-tr-3xl"></div>
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-[#93f2f2] rounded-bl-3xl"></div>
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[#93f2f2] rounded-br-3xl"></div>
            
            {/* Animated Scan Line */}
            {!isProcessing && (
              <motion.div 
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#93f2f2] to-transparent shadow-[0_0_20px_#93f2f2] z-20"
              />
            )}

            {isProcessing && (
              <div className="flex flex-col items-center gap-4 bg-black/40 backdrop-blur-md p-8 rounded-3xl z-30 pointer-events-auto border border-white/10">
                {isSuccess ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-sm font-bold tracking-widest uppercase text-green-400">Scan Optimized</p>
                  </motion.div>
                ) : (
                  <>
                    <Loader2 className="w-10 h-10 animate-spin text-[#93f2f2]" />
                    <p className="text-sm font-bold tracking-widest uppercase">Analyzing Label...</p>
                  </>
                )}
              </div>
            )}
            
            {error && (
              <div className="absolute inset-x-0 -bottom-20 bg-red-500/80 p-3 rounded-lg text-center text-xs pointer-events-auto">
                {error}
              </div>
            )}
          </div>

          {/* Status */}
          <div className="mt-12 pointer-events-auto">
            <div className="flex items-center gap-2 bg-[#a3f69c] text-[#005312] px-4 py-2 rounded-full backdrop-blur-sm">
              <CheckCircle className="w-4 h-4 fill-current" />
              <span className="text-xs font-bold uppercase tracking-widest">Auto-Focus Active</span>
            </div>
          </div>
        </main>

        {/* Bottom Controls */}
        <footer className="p-8 flex flex-col items-center gap-8 pointer-events-auto">
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleFileUpload}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all active:scale-95 group"
          >
            <ImageIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-sm">Upload from Gallery</span>
          </button>

          <div className="flex justify-between w-full max-w-xs items-end">
            <div className="flex flex-col items-center gap-2 opacity-60">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10">
                <ScanIcon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase">Barcode</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="w-16 h-16 rounded-full border-2 border-[#93f2f2] p-1.5"
              >
                <div className="w-full h-full bg-white rounded-full"></div>
              </motion.button>
              <span className="text-[10px] font-bold uppercase tracking-widest">Capture</span>
            </div>

            <div className="flex flex-col items-center gap-2 opacity-60">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10">
                <History className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase">Recent</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Focus Mask */}
      <div className="fixed inset-0 z-[5] pointer-events-none">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-3xl shadow-[0_0_0_2000px_rgba(0,0,0,0.5)]"></div>
      </div>
    </div>
  );
}
