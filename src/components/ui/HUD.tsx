import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function HUD() {
  const combo = usePortfolioStore((state) => state.combo);
  const isMuted = usePortfolioStore((state) => state.isMuted);
  const toggleMute = usePortfolioStore((state) => state.toggleMute);

  return (
    // Panel lateral con Glassmorphism, fijo a la izquierda
    <div className="absolute top-0 left-0 h-full w-80 bg-slate-900/40 backdrop-blur-md border-r border-white/10 z-30 flex flex-col justify-between p-8 pointer-events-auto shadow-2xl">
      
      {/* SECCIÓN SUPERIOR: Perfil del Reclutador */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight mb-1">
            German Laste
          </h1>
          <h2 className="text-pink-400 font-bold tracking-widest text-sm uppercase">
            React & Node.js Dev
          </h2>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed">
          Especializado en crear interfaces interactivas, sistemas de automatización y experiencias de usuario fluidas.
        </p>

        {/* Enlaces rápidos de escape */}
        <div className="flex gap-4 pt-2">
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-pink-500/20 hover:border-pink-400 transition-colors">
            {/* Icono de GitHub (puedes reemplazar el SVG después) */}
            <span className="font-bold">GH</span>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-pink-500/20 hover:border-pink-400 transition-colors">
            {/* Icono de LinkedIn */}
            <span className="font-bold">IN</span>
          </a>
          <a href="#" className="h-10 px-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-pink-500/20 hover:border-pink-400 transition-colors text-sm font-bold">
            CV PDF
          </a>
        </div>
      </div>

      {/* SECCIÓN INFERIOR: Controles del Juego */}
      <div className="space-y-6">
        {/* Combo Counter integrado en el HUD */}
        <div className="bg-black/30 rounded-xl p-4 border border-white/5">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Current Combo</p>
          <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 italic drop-shadow-[0_0_15px_rgba(244,143,177,0.4)]">
            {combo}x
          </div>
        </div>

        {/* Control de Audio */}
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