import { usePortfolioStore } from '@/store/usePortfolioStore';
import { motion } from 'framer-motion';

export default function TopBar() {
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);
  const toggleBgMusic = usePortfolioStore((state) => state.toggleBgMusic);
  const bgVolume = usePortfolioStore((state) => state.bgVolume);
  const setBgVolume = usePortfolioStore((state) => state.setBgVolume);

  return (
    <header className="h-14 bg-slate-900/60 backdrop-blur-md border border-white/10 flex items-center justify-between px-6 z-40 shadow-[0_0_30px_rgba(0,0,0,0.5)] rounded-full gap-8">
      
      {/* IZQUIERDA: Logo / Status */}
      <div className="flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
        <span className="font-mono text-xs uppercase tracking-widest text-slate-300">
          System <span className="text-white font-bold">Online</span>
        </span>
      </div>

      {/* DERECHA: Reproductor de Audio Integrado */}
      <div className="flex items-center gap-6 bg-black/20 px-6 py-2 rounded-full border border-white/5">
        
        {/* Ecualizador Visual (Palpita con la música) */}
        <div className="flex items-end gap-1 h-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-1 bg-pink-400 rounded-t-sm"
              animate={{ 
                height: isBgPlaying ? ["20%", "100%", "40%", "80%", "20%"] : "20%" 
              }}
              transition={{
                repeat: Infinity,
                duration: 0.5 + (i * 0.1), // Desfasaje para que parezca aleatorio
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Botón Play/Pause */}
        <button 
          onClick={toggleBgMusic}
          className="text-white hover:text-pink-400 transition-colors font-bold text-sm tracking-wider w-16 text-left"
        >
          {isBgPlaying ? 'PAUSE' : 'PLAY'}
        </button>

        {/* Slider de Volumen */}
        <div className="flex items-center gap-2 group">
          <span className="text-xs text-slate-500 group-hover:text-pink-300 transition-colors">VOL</span>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={bgVolume}
            onChange={(e) => setBgVolume(parseFloat(e.target.value))}
            className="w-24 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-400"
          />
        </div>

      </div>
    </header>
  );
}