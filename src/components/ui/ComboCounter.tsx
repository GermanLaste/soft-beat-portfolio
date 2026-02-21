import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function ComboCounter() {
  // * RENDIMIENTO: Suscripción selectiva. 
  // Este componente ignora si cambia el activeProject o isMuted. Solo le importa el combo.
  const combo = usePortfolioStore((state) => state.combo);

  // * EDGE CASE: Si el combo es 0 o 1, no tiene sentido mostrarlo en pantalla.
  // En los juegos de ritmo, el combo empieza a importar a partir del 2do golpe.
  if (combo < 2) return null;

  return (
    // Posicionamiento absoluto para que flote sobre el canvas
    <div className="absolute bottom-8 right-8 pointer-events-none z-50 flex flex-col items-end">
      <motion.span 
        className="text-accent text-sm font-bold uppercase tracking-widest mb-[-8px]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Combo
      </motion.span>
      
      {/* * PATRÓN DE DISEÑO: AnimatePresence con Key Binding
        * Al atar la prop `key` al valor de `combo`, React destruye y recrea el elemento.
        * Esto obliga a Framer Motion a ejecutar la animación `initial` en cada clic.
        */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={combo}
          initial={{ scale: 1.5, opacity: 0, color: '#F3E5F5' }} // Inicia grande y lavanda
          animate={{ scale: 1, opacity: 1, color: '#2D3748' }}   // Termina normal y gris carbón
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          className={twMerge(
            clsx(
              "text-7xl font-black drop-shadow-lg select-none",
              // Huevo de pascua visual: Si pasas de 10 de combo, el número se pinta de rosa chicle
              combo >= 10 && "text-primary drop-shadow-[0_0_15px_rgba(255,209,220,0.8)]"
            )
          )}
        >
          {combo}x
        </motion.div>
      </AnimatePresence>
    </div>
  );
}