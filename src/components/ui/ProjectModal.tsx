import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { projectsData } from '@/data/portfolioData';

export default function ProjectModal() {
  const activeProject = usePortfolioStore((state) => state.activeProject);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);

  // * PREVENCIÓN DE ERRORES: Cierre con teclado
  // Añadimos un event listener para cerrar el modal con la tecla Escape.
  // Es vital limpiar el listener en el return (cleanup function) para evitar fugas de memoria.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActiveProject]);

  // Si no hay proyecto seleccionado, React no renderiza nada en el DOM.
  const project = activeProject ? projectsData[activeProject] : null;

  return (
    <AnimatePresence>
      {activeProject && project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* * BACKDROP INTERACTIVO
            * El fondo oscuro difuminado. Si el usuario hace clic aquí, el modal se cierra.
            */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="absolute inset-0 bg-text/20 backdrop-blur-sm cursor-pointer"
          />

          {/* * LA TARJETA DEL PROYECTO
            * Usamos físicas de resorte para que entre rebotando suavemente.
            */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 400 }}
            className="relative w-full max-w-lg bg-background border-4 border-primary rounded-3xl p-8 shadow-2xl z-10 cursor-default"
          >
            <h2 className="text-3xl font-black text-text mb-4 tracking-tight">
              {project.title}
            </h2>
            <p className="text-text/80 leading-relaxed mb-6 font-medium">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="px-3 py-1 bg-accent/50 text-text text-xs font-bold uppercase tracking-wider rounded-full border-2 border-accent"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => setActiveProject(null)}
              className="w-full py-3 bg-primary text-text font-black uppercase tracking-widest rounded-xl hover:bg-primary/80 transition-colors active:scale-95"
            >
              Cerrar
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}