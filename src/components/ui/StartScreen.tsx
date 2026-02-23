import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function StartScreen() {
  const hasStarted = usePortfolioStore((state) => state.hasStarted);
  const startGame = usePortfolioStore((state) => state.startGame);
  
  const startProfessionalMode = () => {
  usePortfolioStore.setState((state) => ({ 
    hasStarted: true, 
    isBgPlaying: false, 
    isMuted: true,
    // Aquí está el truco: Desbloqueamos los proyectos instantáneamente
    unlockedSections: { ...state.unlockedSections, projects: true } 
  }));
};

  return (
    <AnimatePresence>
      {!hasStarted && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/85 backdrop-blur-md"
        >
          <div className="text-center space-y-8 max-w-3xl px-6 relative z-10">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <h1 className="text-white text-5xl md:text-6xl font-black tracking-tight drop-shadow-lg">
                German Laste
              </h1>
              <h2 className="text-pink-400 text-2xl md:text-3xl font-bold tracking-wide">
                Desarrollador Full-Stack
              </h2>
              <p className="text-slate-300 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                Especializado en React y Node.js. Transformo ideas complejas en soluciones escalables, robustas y experiencias web inmersivas.
              </p>
            </motion.div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-6"
            >
              {/* Modo Profesional (Sin sonido, directo al contenido) */}
              <button 
                onClick={startProfessionalMode}
                className="w-full sm:w-auto px-8 py-3 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-200 transition-colors shadow-lg"
              >
                Ver Portfolio
              </button>
              
              {/* Modo Interactivo (Con sonido y reactividad) */}
              <button 
                onClick={startGame}
                className="w-full sm:w-auto px-8 py-3 border-2 border-pink-400 text-pink-400 font-bold rounded-full hover:bg-pink-400/10 transition-colors flex items-center justify-center gap-3 shadow-[0_0_15px_rgba(244,143,177,0.3)]"
              >
                <span>Activar Experiencia Sonora</span>
                <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping"></span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}