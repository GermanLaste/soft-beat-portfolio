import { Handle, Position } from 'reactflow';
import { motion, type Variants } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function HitCircle({ data }: { data: any }) {
  const setHoveredProject = usePortfolioStore((state) => state.setHoveredProject);
  const viewedProjects = usePortfolioStore((state) => state.viewedProjects);
  const markProjectAsViewed = usePortfolioStore((state) => state.markProjectAsViewed);
  
  const isViewed = data.projectId && viewedProjects.has(data.projectId);

  const size = data.size || 150; 
  const color = data.color || '#FFD1DC'; 
  // Ajusté ligeramente el tamaño de fuente para que se vea mejor en negrita oscura
  const labelSize = size > 200 ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl';

  // Animación de pulso (solo si no ha sido visto)
  const pulseVariant: Variants = {
    attention: {
      scale: [1, 1.05, 1],
      boxShadow: [
        `0 0 40px ${color}40, inset 0 0 20px ${color}20`,
        `0 0 70px ${color}60, inset 0 0 40px ${color}30`,
        `0 0 40px ${color}40, inset 0 0 20px ${color}20`
      ],
      transition: {
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    idle: {
      scale: 1,
      boxShadow: `0 0 40px ${color}40, inset 0 0 20px ${color}20`,
      transition: { duration: 0.5 }
    }
  };

  const handleClick = () => {
    if (data.projectId) {
      markProjectAsViewed(data.projectId);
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
      whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
      className="relative rounded-full flex items-center justify-center cursor-pointer border-[4px] backdrop-blur-md transition-colors pointer-events-auto z-10 group"
      style={{ 
        width: size, 
        height: size, 
        borderColor: color,
        backgroundColor: `${color}25`, // Un poco más de opacidad en el fondo para ayudar al contraste
      }}
    >
      <Handle type="target" position={Position.Left} className="opacity-0" />
      <Handle type="source" position={Position.Right} className="opacity-0" />

      {/* Anillo interior decorativo */}
      <div 
        className="absolute inset-3 rounded-full border-[2px] opacity-40 group-hover:opacity-60 transition-opacity"
        style={{ borderColor: color }}
      ></div>

      {/* ETIQUETA DE TEXTO CORREGIDA */}
      {/* Se cambió text-white por text-slate-900 para máximo contraste */}
      <span className={`font-black text-slate-900 ${labelSize} tracking-tight text-center px-4 z-20 pointer-events-none select-none drop-shadow-sm`}>
        {data.label}
      </span>
    </motion.div>
  );
}