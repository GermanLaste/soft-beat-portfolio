import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function StartScreen() {
  const hasStarted = usePortfolioStore((state) => state.hasStarted);
  const startGame = usePortfolioStore((state) => state.startGame);

  return (
    <AnimatePresence>
      {!hasStarted && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-md cursor-pointer"
          onClick={startGame} // Al hacer clic en cualquier lado, arranca todo
        >
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-6"
          >
            {/* Un pequeño detalle visual palpitante */}
            <div className="w-16 h-16 rounded-full border-4 border-pink-400 flex items-center justify-center shadow-[0_0_30px_rgba(244,143,177,0.5)]">
              <div className="w-4 h-4 rounded-full bg-pink-400 animate-ping"></div>
            </div>
            
            <div className="text-center space-y-2">
              <h2 className="text-white text-3xl font-black tracking-widest uppercase drop-shadow-md">
                Iniciar Experiencia
              </h2>
              <p className="text-slate-400 text-sm font-bold tracking-widest uppercase">
                Haz clic en cualquier lugar para comenzar
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}