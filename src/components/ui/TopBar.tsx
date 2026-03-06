import { usePortfolioStore } from '@/store/usePortfolioStore';
import { motion } from 'framer-motion';

export default function TopBar() {
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);
  const toggleBgMusic = usePortfolioStore((state) => state.toggleBgMusic);
  const bgVolume = usePortfolioStore((state) => state.bgVolume);
  const setBgVolume = usePortfolioStore((state) => state.setBgVolume);

  return (
    <header className="absolute top-6 right-6 bg-slate-900/50 backdrop-blur-xl border border-white/10 flex items-center gap-6 px-6 py-3 z-40 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.3)]">      
      {/* IZQUIERDA: Enlaces Profesionales */}
      <div className="flex items-center gap-6">
        <a href="https://github.com/GermanLaste" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white text-[11px] font-bold uppercase tracking-widest transition-colors">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/german-laste/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#A7FFEB] text-[11px] font-bold uppercase tracking-widest transition-colors">
          LinkedIn
        </a>
        <div className="h-3 w-px bg-white/20"></div>
        <a href="/CV-GermánLaste.pdf_2025_11_28.pdf" download className="bg-pink-400 hover:bg-pink-300 text-white text-[11px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 px-6 py-2.5 rounded-full shadow-[0_4px_15px_rgba(244,143,177,0.4)] hover:shadow-[0_6px_25px_rgba(244,143,177,0.7)] hover:-translate-y-1">
          Descargar CV <span className="text-lg leading-none font-normal">↓</span>
        </a>
      </div>

      {/* DERECHA: Reproductor y Estado */}
      <div className="flex items-center gap-6">
        {/* Slider de Volumen Sutil */}
        <div className="hidden md:flex items-center gap-2 group">
          <span className="text-[9px] text-slate-500 group-hover:text-pink-300 font-bold tracking-widest transition-colors uppercase">Vol</span>
          <input 
            type="range" min="0" max="1" step="0.01" value={bgVolume}
            onChange={(e) => setBgVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-pink-400"
          />
        </div>

        {/* Reproductor Visual */}
        <div 
          onClick={toggleBgMusic}
          className="flex items-center gap-3 bg-white/5 hover:bg-white/10 px-4 py-1.5 rounded-full border border-white/10 cursor-pointer transition-colors"
        >
          <div className="flex items-end gap-[2px] h-3">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                className="w-[3px] bg-pink-400 rounded-t-sm"
                animate={{ height: isBgPlaying ? ["20%", "100%", "30%", "80%", "20%"] : "20%" }}
                transition={{ repeat: Infinity, duration: 0.4 + (i * 0.1), ease: "easeInOut" }}
              />
            ))}
          </div>
          <span className="text-white font-bold text-[10px] tracking-widest uppercase">
            {isBgPlaying ? 'BGM On' : 'BGM Off'}
          </span>
        </div>
      </div>
    </header>
  );
}