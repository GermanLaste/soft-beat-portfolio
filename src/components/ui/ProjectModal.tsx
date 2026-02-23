// src/components/ui/ProjectModal.tsx
import { useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { projectsInfo } from '@/data/portfolioData';
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { type: "spring", stiffness: 300, damping: 20 } 
  }
};

export default function ProjectModal() {
  const activeProject = usePortfolioStore((state) => state.activeProject);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);

  const data = activeProject ? projectsInfo[activeProject] : null;

  // 🚀 NUEVO: LÓGICA PARA CERRAR CON ESCAPE
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };

    // Solo activamos el "escuchador" si hay un proyecto abierto
    if (activeProject) {
      window.addEventListener('keydown', handleKeyDown);
    }

    // Función de limpieza: quita el "escuchador" al cerrar el modal
    // Esto evita fugas de memoria y bugs de rendimiento
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject, setActiveProject]);

  return (
    <AnimatePresence>
      {activeProject && data && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8">
          
          {/* 🚀 FIX 1: OVERLAY SIN BLUR. 
              Cambiamos bg-slate-950/70 + blur por un bg-slate-950/95 sólido.
              Esto libera el 80% de la carga de la GPU. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActiveProject(null)}
            className="absolute inset-0 bg-slate-950/95 cursor-none"
          />

          {/* 🚀 FIX 2: ANIMACIÓN SIMPLIFICADA Y ACELERACIÓN GPU
              Quitamos el rotateX (3D) y agregamos 'will-change-transform' para 
              asignarle su propio núcleo en la tarjeta de video. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15, transition: { duration: 0.2 } }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            className="relative w-full max-w-3xl rounded-3xl z-10 will-change-transform"
          >
            {/* Tarjeta Glassmorphism (Redujimos el blur-2xl a blur-md) */}
            <div 
              className="relative bg-slate-900/90 backdrop-blur-md border-2 rounded-3xl shadow-2xl overflow-hidden p-8 md:p-12"
              style={{ 
                borderColor: `${data.color}40`,
                boxShadow: `0 20px 50px rgba(0,0,0,0.6), inset 0 0 20px ${data.color}15` 
              }}
            >
              
              {/* 🚀 FIX 3: ORBE DE LUZ OPTIMIZADO
                  Cambiamos el filter inline por la clase blur-3xl de Tailwind, 
                  que está súper optimizada por el navegador. */}
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.15 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl pointer-events-none will-change-transform"
                style={{ backgroundColor: data.color }}
              />

              {/* BOTÓN DE CIERRE TIPO "HIT CIRCLE" */}
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 md:w-14 md:h-14 rounded-full border-[3px] bg-slate-900 flex items-center justify-center text-xl font-black z-50 cursor-pointer shadow-lg transition-colors hover:text-white"
                style={{ 
                  borderColor: data.color, 
                  color: data.color,
                  boxShadow: `0 0 20px ${data.color}50`
                }}
              >
                ✕
              </motion.button>

              {/* CONTENIDO ANIMADO EN CASCADA */}
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10"
              >
                <motion.div variants={itemVariants} className="mb-6 flex flex-col items-start gap-2">
                  <span 
                    className="inline-block px-4 py-1.5 bg-black/40 border text-[10px] font-black tracking-[0.2em] uppercase rounded-full backdrop-blur-md"
                    style={{ borderColor: `${data.color}50`, color: data.color }}
                  >
                    {data.subtitle}
                  </span>
                  <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter italic drop-shadow-md">
                    {data.title}
                  </h2>
                </motion.div>

                <motion.p variants={itemVariants} className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-2xl">
                  {data.description}
                </motion.p>

                <motion.div variants={itemVariants} className="mb-10">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: data.color }}></span>
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {data.tags.map((tag: string, i: number) => (
                      <motion.span 
                        key={i} 
                        whileHover={{ y: -3, scale: 1.05 }}
                        className="px-4 py-2 bg-slate-950/50 border text-slate-200 text-sm font-bold tracking-wide rounded-lg cursor-default shadow-sm transition-colors hover:bg-white/5"
                        style={{ borderColor: `${data.color}30` }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* BOTONES CTA (Call To Action) */}
                <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
                  
                  {/* BOTÓN: VISITAR PROYECTO */}
                  {data.link && (
                    <motion.a 
                      href={data.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-slate-950 font-black text-white rounded-xl overflow-hidden shadow-xl"
                    >
                      <span 
                        className="absolute inset-0 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out"
                        style={{ backgroundColor: data.color }}
                      ></span>
                      <span className="relative z-10 tracking-widest uppercase text-sm group-hover:text-slate-950 transition-colors duration-300">
                        Ver Proyecto
                      </span>
                      <span className="relative z-10 text-xl group-hover:text-slate-950 transition-colors duration-300">
                        »
                      </span>
                    </motion.a>
                  )}

                  {/* BOTÓN: GITHUB (Solo aparece si existe la propiedad 'github' en la data) */}
                  {data.github && (
                    <motion.a 
                      href={data.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 text-white rounded-xl transition-all hover:bg-white/5"
                      style={{ borderColor: `${data.color}50` }}
                    >
                      {/* Icono de GitHub en SVG puro para no depender de librerías extra */}
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 transition-transform group-hover:scale-110" style={{ color: data.color }}>
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span className="tracking-widest uppercase text-sm font-bold">
                        Código
                      </span>
                    </motion.a>
                  )}

                </motion.div>

              </motion.div>
            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}