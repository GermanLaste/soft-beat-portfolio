// src/components/canvas/nodes/HitCircle.tsx
import { Handle, Position } from 'reactflow';
import { motion, type Variants } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function HitCircle({ data }: { data: any }) {
  // Estados y acciones para el Hover y lo "Visto"
  const setHoveredProject = usePortfolioStore((state) => state.setHoveredProject);
  const viewedProjects = usePortfolioStore((state) => state.viewedProjects);
  const markProjectAsViewed = usePortfolioStore((state) => state.markProjectAsViewed);
  
  // ¡AQUÍ ESTÁ LA MAGIA! Traemos las acciones clave para abrir el Modal y el Combo
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);
  const incrementCombo = usePortfolioStore((state) => state.incrementCombo);
  const triggerParticleBurst = usePortfolioStore((state) => state.triggerParticleBurst);

  const isViewed = data.projectId && viewedProjects.has(data.projectId);
  const isProject = data.projectId && !['about', 'contact'].includes(data.projectId);

  const size = isProject ? (data.size || 150) * 1.3 : (data.size || 150); 
  const color = data.color || '#FFD1DC'; 
  const labelSize = size > 200 ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl';

  const baseGlow = isProject 
    ? `0 0 40px ${color}80, inset 0 0 20px ${color}50` 
    : `0 0 20px ${color}40, inset 0 0 10px ${color}20`;
  
  const activeGlow = isProject
    ? `0 0 80px ${color}, inset 0 0 40px ${color}80`
    : `0 0 50px ${color}60, inset 0 0 30px ${color}40`;

  const pulseVariant: Variants = {
    attention: {
      scale: [1, 1.05, 1],
      boxShadow: [baseGlow, activeGlow, baseGlow],
      transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
    },
    idle: {
      scale: 1,
      boxShadow: baseGlow,
      transition: { duration: 0.5 }
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    // Evitamos que el clic se escape al fondo del mapa
    e.stopPropagation(); 
    
    if (data.projectId) {
      markProjectAsViewed(data.projectId);
      
      // DISPARAMOS TODAS LAS INTERACCIONES DEL JUEGO:
      setActiveProject(data.projectId); // <-- ESTO ABRE EL MODAL AL INSTANTE
      incrementCombo();
      triggerParticleBurst(e.clientX, e.clientY);
    }
  };

  return (
    <motion.div 
      onMouseEnter={() => data.projectId && setHoveredProject(data.projectId)}
      onMouseLeave={() => setHoveredProject(null)}
      onClick={handleClick}
      variants={pulseVariant}
      initial="idle"
      animate={!isViewed ? "attention" : "idle"}
      whileHover={{ 
        scale: 1.08, 
        borderWidth: '6px', 
        boxShadow: activeGlow,
        transition: { type: "spring", stiffness: 300, damping: 15 } 
      }}
      whileTap={{ scale: 0.95 }}
      className="relative rounded-full flex flex-col items-center justify-center cursor-pointer backdrop-blur-md transition-colors pointer-events-auto z-10 group"
      style={{ 
        width: size, 
        height: size, 
        borderColor: color,
        borderWidth: isProject ? '5px' : '4px', 
        backgroundColor: `${color}25`, 
      }}
    >
      <Handle type="target" position={Position.Left} className="opacity-0" />
      <Handle type="source" position={Position.Right} className="opacity-0" />

      <div 
        className="absolute inset-3 rounded-full border-[2px] opacity-40 group-hover:opacity-80 transition-opacity"
        style={{ borderColor: color }}
      ></div>

      <div className="flex flex-col items-center justify-center z-20 pointer-events-none select-none">
        <span className={`font-black text-slate-900 ${labelSize} tracking-tight text-center px-4 drop-shadow-sm`}>
          {data.label}
        </span>
        {data.subtitle && (
          <span className="text-slate-800 text-sm font-bold opacity-75 mt-1 text-center px-2">
            {data.subtitle}
          </span>
        )}
      </div>
    </motion.div>
  );
}