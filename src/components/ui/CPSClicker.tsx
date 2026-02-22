import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useAudio } from '@/hooks/useAudio';

export default function CPSClicker() {
  const incrementCombo = usePortfolioStore((state) => state.incrementCombo);
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);
  const playHitSound = useAudio('/sounds/hit-sound.mp3', 0.4); 
  
  const [clicks, setClicks] = useState<number[]>([]);
  const [cps, setCps] = useState(0);
  const beatDuration = 1.33;

  // Manejador del clic
  const handleClick = () => {
    const now = Date.now();
    // Guardamos los clics y limpiamos los que tengan más de 1 segundo de antigüedad
    setClicks((prev) => [...prev.filter((t) => now - t < 1000), now]);
    incrementCombo();
    playHitSound();
  };

  // Bucle para actualizar el número de CPS visualmente
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setCps(clicks.filter((t) => now - t < 1000).length);
    }, 100);
    return () => clearInterval(interval);
  }, [clicks]);

  return (
    <div className="flex flex-col items-center gap-4 p-4 bg-black/30 rounded-xl border border-white/5">
      
      {/* Cabecera del contador */}
      <div className="flex justify-between w-full px-2">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Test CPS</span>
        <span className="text-xs font-black text-pink-400">{cps} CPS</span>
      </div>
      
      {/* Pelota interactiva */}
      <div className="relative flex items-center justify-center w-24 h-24">
         {/* Anillo de aproximación (Opcional, para mantener la estética) */}
         {isBgPlaying && (
          <motion.div 
            className="absolute inset-0 rounded-full border-[2px] border-pink-400/50 pointer-events-none z-0" 
            animate={{ scale: [1, 1.4], opacity: [0.5, 0] }} 
            transition={{ repeat: Infinity, duration: beatDuration, ease: "easeOut" }}
          />
        )}
        
        <motion.button
          onClick={handleClick}
          initial={{ scale: 0.9 }}
          animate={{ scale: isBgPlaying ? [0.9, 0.93, 0.9] : 0.9 }}
          transition={{ repeat: isBgPlaying ? Infinity : 0, duration: beatDuration, ease: "easeInOut" }}
          whileHover={{ scale: 1 }}
          whileTap={{ scale: 0.8 }} // Se aplasta al hacerle clic rápido
          className="w-20 h-20 rounded-full bg-slate-900 border-[3px] border-pink-400 flex items-center justify-center shadow-[0_0_15px_rgba(244,143,177,0.4)] z-10 focus:outline-none cursor-pointer"
        >
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white/5 rounded-t-full pointer-events-none"></div>
          <span className="text-white font-black text-sm tracking-widest drop-shadow-md">CLICK</span>
        </motion.button>
      </div>

    </div>
  );
}