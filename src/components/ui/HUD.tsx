import { useEffect } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import confetti from 'canvas-confetti';
import CPSClicker from './CPSClicker'; 

export default function HUD() {
  const combo = usePortfolioStore((state) => state.combo);
  const isMuted = usePortfolioStore((state) => state.isMuted);
  const toggleMute = usePortfolioStore((state) => state.toggleMute);
  
  // SOLUCIÓN: El estado se llama arriba de todo, cumpliendo las reglas de React
  const isProjectsUnlocked = usePortfolioStore((state) => state.unlockedSections.projects);

  // LA MAGIA DEL CONFETTI (Múltiplos de 50)
  useEffect(() => {
    if (combo > 0 && combo % 50 === 0) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { x: 0.5, y: 0.5 }, 
        colors: ['#f472b6', '#c084fc', '#60a5fa', '#ffffff'],
        disableForReducedMotion: true
      });
    }
  }, [combo]);

  return (
    <div className="w-full h-full bg-slate-900/40 backdrop-blur-md border-r border-white/10 z-30 flex flex-col justify-between p-8 pointer-events-auto">
      
      {/* SECCIÓN SUPERIOR: Perfil y Guía */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight mb-1">German Laste</h1>
          <h2 className="text-pink-400 font-bold tracking-widest text-sm uppercase">React & Node.js Dev</h2>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">
          Especializado en crear interfaces interactivas, sistemas de automatización y experiencias de usuario fluidas.
        </p>

        {/* PANEL DE GUÍA (TUTORIAL) */}
        <div className="bg-pink-500/10 border border-pink-500/30 rounded-xl p-4 relative overflow-hidden shadow-[0_0_15px_rgba(236,72,153,0.1)]">
          <div className="absolute top-0 left-0 w-1 h-full bg-pink-500 animate-pulse"></div>
          <p className="text-pink-400 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pink-400"></span>
            Guía Interactiva
          </p>
          <p className="text-slate-200 text-sm font-medium">
            {/* Ahora lee la variable de forma segura, sin crashear */}
            {combo === 0 
              ? "Haz clic en el nodo 'Sobre Mí' para abrir la información." 
              : !isProjectsUnlocked 
                ? "Completa el slider 'Proyectos' deslizando la burbuja hacia la derecha." 
                : "desliza el mouse para explorar los proyectos a la derecha y hazles clic."}
          </p>
        </div>
      </div>

      {/* SECCIÓN CENTRAL: El Minijuego (CPS y Combo) */}
      <div className="space-y-4 my-auto pt-6">
        <div className="bg-black/30 rounded-xl p-4 border border-white/5 text-center">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Current Combo</p>
          <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 italic drop-shadow-[0_0_15px_rgba(244,143,177,0.4)]">
            {combo}x
          </div>
        </div>

        <CPSClicker />
      </div>

      {/* SECCIÓN INFERIOR: Audio */}
      <div>
        <button 
          onClick={toggleMute}
          className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest cursor-pointer w-full group"
        >
          <div className="w-8 h-8 rounded-full border border-slate-600 group-hover:border-pink-400 flex items-center justify-center">
            {isMuted ? '🔇' : '🎵'}
          </div>
          {isMuted ? 'Audio Off' : 'Audio On'}
        </button>
      </div>

    </div>
  );
}