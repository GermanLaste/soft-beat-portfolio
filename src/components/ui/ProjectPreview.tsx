import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { projectsData } from './ProjectModal'; // Aprovechamos la base de datos que ya tienes en el modal!

export default function ProjectPreview() {
  const hoveredProject = usePortfolioStore((state) => state.hoveredProject);
  // Leemos de projectsData usando el ID
  const data = hoveredProject ? projectsData[hoveredProject] : null;

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0, x: -30, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -10, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          // AQUI ESTA LA MAGIA: Cambiamos 'absolute' por 'fixed'
          className="fixed bottom-10 left-10 z-[100] pointer-events-none" 
        >
          <div 
            className="bg-slate-900/80 backdrop-blur-xl border-l-4 p-5 rounded-r-2xl shadow-[0_15px_40px_rgba(0,0,0,0.6)] w-72"
            style={{ borderColor: data.color }}
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-2.5 h-2.5 rounded-full animate-pulse shadow-lg" style={{ backgroundColor: data.color, boxShadow: `0 0 10px ${data.color}` }} />
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                {data.subtitle}
              </span>
            </div>
            
            <h3 className="text-3xl font-black text-white italic tracking-tighter drop-shadow-md mb-3">
              {data.title}
            </h3>
            
            <div className="flex flex-wrap gap-2">
              {data.tags.map((tag: string, i: number) => (
                <span 
                  key={i} 
                  className="px-2 py-1 bg-white/5 border border-white/10 text-slate-300 text-[9px] font-bold uppercase tracking-wider rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}