import { useEffect } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import confetti from 'canvas-confetti';

export default function HUD() {
  const combo = usePortfolioStore((state) => state.combo);
  const isMuted = usePortfolioStore((state) => state.isMuted);
  const toggleMute = usePortfolioStore((state) => state.toggleMute);
  const isProjectsUnlocked = usePortfolioStore((state) => state.unlockedSections.projects);

  useEffect(() => {
    if (combo > 0 && combo % 50 === 0) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { x: 0.5, y: 0.5 }, 
        colors: ['#FFD1DC', '#E1BEE7', '#A7FFEB', '#ffffff'], 
        disableForReducedMotion: true
      });
    }
  }, [combo]);

  return (
    <div className="w-full h-full bg-slate-950/30 backdrop-blur-sm border-r border-white/10 z-30 flex flex-col justify-between p-8 pointer-events-auto shadow-[10px_0_30px_rgba(0,0,0,0.3)]">
      
      {/* HEADER: Identidad (Player Profile) */}
      <div className="space-y-6"> {/* Cambié space-y-4 a space-y-6 para que respire más */}
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter drop-shadow-md">German Laste</h1>
          <div className="flex items-center gap-3 mt-1">
            <span className="px-2 py-1 bg-pink-400/20 border border-pink-400/50 text-pink-300 text-[10px] font-bold uppercase tracking-widest rounded-sm">Lvl. 99</span>
            <h2 className="text-slate-300 font-bold tracking-widest text-xs uppercase">Full-Stack Developer</h2>
          </div>
        </div>
        
        {/* STATS BASE (Métricas profesionales) */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/5 border border-white/10 rounded-lg p-3">
            <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">Stack Principal</p>
            {/* UX: Texto más blanco y grueso para mejor contraste */}
            <p className="text-slate-100 text-sm font-extrabold mt-1 tracking-wide drop-shadow-sm">React & Node.js</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-3">
            <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">Especialidad</p>
            {/* UX: Mantenemos el acento cyan brillante */}
            <p className="text-[#A7FFEB] text-sm font-extrabold mt-1 tracking-wide drop-shadow-sm">Automatización</p>
          </div>
        </div>

        {/* ACCIONES: Redes Sociales y CV */}
        <div className="flex flex-col gap-3 mt-2">
          <div className="flex gap-3">
            <a 
              href="https://github.com/GermanLaste" 
              target="_blank" 
              rel="noreferrer" 
              className="flex-1 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-center py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors border border-slate-700/50"
            >
              GitHub
            </a>
            <a 
              href="https://linkedin.com/in/germanlaste" 
              target="_blank" 
              rel="noreferrer" 
              className="flex-1 bg-slate-800/80 hover:bg-[#A7FFEB]/10 text-slate-300 hover:text-[#A7FFEB] text-center py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors border border-slate-700/50"
            >
              LinkedIn
            </a>
          </div>
          <a 
            href="/cv.pdf" 
            download 
            className="w-full bg-pink-400 hover:bg-pink-300 text-white text-center py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all shadow-[0_4px_15px_rgba(244,143,177,0.3)] hover:shadow-[0_6px_20px_rgba(244,143,177,0.6)] hover:-translate-y-1"
          >
            Descargar CV <span className="text-sm leading-none font-normal ml-1">↓</span>
          </a>
        </div>
      </div>

      {/* MID: El Combo (Tu identidad) */}
      <div className="flex flex-col items-center justify-center space-y-2 py-8">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse"></span>
          Current Beat Combo
        </p>
        <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-pink-200 drop-shadow-[0_0_20px_rgba(255,209,220,0.5)] italic tracking-tighter">
          {combo}x
        </div>
        {!isProjectsUnlocked && combo === 0 && (
          <p className="text-pink-400/80 text-xs font-medium text-center max-w-[200px] mt-4">
            Desliza el slider central para iniciar el recorrido.
          </p>
        )}
      </div>

      {/* FOOTER: Controles */}
      <div className="space-y-4">
        <button 
          onClick={toggleMute}
          className="flex items-center justify-between w-full px-4 py-3 bg-black/20 hover:bg-black/40 border border-white/5 hover:border-pink-400/50 rounded-xl transition-all group"
        >
          <span className="text-slate-400 group-hover:text-pink-300 text-xs font-bold uppercase tracking-widest transition-colors">
            {isMuted ? 'System Audio: Muted' : 'System Audio: Active'}
          </span>
          <span className="text-lg opacity-70 group-hover:opacity-100">{isMuted ? '🔇' : '🎵'}</span>
        </button>
      </div>
    </div>
  );
}