import { memo, useState, useRef, useEffect } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const HoldNode = ({ data, isConnectable }: NodeProps) => {
  // Conectamos con el estado global
  const unlockContact = usePortfolioStore((state) => state.unlockContact);
  const isUnlocked = usePortfolioStore((state) => state.unlockedSections.contact);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);
  const incrementCombo = usePortfolioStore((state) => state.incrementCombo);

  const [isHolding, setIsHolding] = useState(false);
const holdTimeout = useRef<number | null>(null); 
  const handlePointerDown = () => {
    // Si ya lo desbloqueó antes, funciona como un HitCircle normal
    if (isUnlocked) {
      setActiveProject(data.projectId);
      incrementCombo();
      return;
    }

    setIsHolding(true);
    
    // Configuramos el temporizador para completar el "Hold"
    holdTimeout.current = setTimeout(() => {
      unlockContact();
      setActiveProject(data.projectId); // Abre tu modal de contacto
      incrementCombo();
      setIsHolding(false);
    }, 1500); // 1.5 segundos para completarlo
  };

  // Cuando el usuario suelta el clic o saca el mouse de la zona
  const handlePointerUpOrLeave = () => {
    if (!isUnlocked) {
      setIsHolding(false);
      // Cancelamos el temporizador si soltó antes de tiempo
      if (holdTimeout.current) {
        clearTimeout(holdTimeout.current);
        holdTimeout.current = null;
      }
    }
  };

  // Limpieza del temporizador por seguridad
  useEffect(() => {
    return () => {
      if (holdTimeout.current) clearTimeout(holdTimeout.current);
    };
  }, []);

  return (
    <div 
      className="relative flex items-center justify-center w-32 h-32 group"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUpOrLeave}
      onPointerLeave={handlePointerUpOrLeave}
      // Prevenimos el menú contextual para que un clic derecho accidental no rompa la mecánica
      onContextMenu={(e) => e.preventDefault()} 
    >
      {/* El anillo de progreso SVG */}
      <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none z-0">
        {/* Fondo oscuro del anillo */}
        <circle cx="64" cy="64" r="58" stroke="#1e293b" strokeWidth="8" fill="none" />
        {/* Línea de progreso animada con Framer Motion */}
        <motion.circle
          cx="64"
          cy="64"
          r="58"
          stroke={isUnlocked ? "#22d3ee" : "#f472b6"} // #22d3ee es Tailwind cyan-400
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: isUnlocked ? 1 : (isHolding ? 1 : 0) }}
          transition={{ 
            duration: isUnlocked ? 0.3 : (isHolding ? 1.5 : 0.3), 
            ease: isHolding ? "linear" : "easeOut" 
          }}
        />
      </svg>

      {/* Círculo interior interactivo */}
      {/* Círculo interior interactivo */}
      <motion.div
        animate={{ scale: isHolding && !isUnlocked ? 0.85 : 1 }}
        className={`w-24 h-24 rounded-full border-[6px] flex flex-col items-center justify-center z-10 relative overflow-hidden cursor-pointer transition-all duration-300
          ${isUnlocked 
            ? 'bg-cyan-500 border-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.6)]' 
            : 'bg-slate-900 border-pink-400 shadow-[0_0_20px_rgba(244,143,177,0.5)]'
          }
        `}
      >
        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 rounded-t-full pointer-events-none"></div>
        <span className={`font-black drop-shadow-md z-20 ${isUnlocked ? 'text-white text-4xl' : 'text-pink-200 text-sm tracking-widest'}`}>
          {isUnlocked ? '✦' : 'HOLD'}
        </span>
      </motion.div>

      {/* Título flotante */}
      <div className="absolute -bottom-6 text-pink-200 font-bold tracking-wider text-sm whitespace-nowrap drop-shadow-md pointer-events-none">
        {data.title}
      </div>

      <Handle type="target" position={Position.Top} isConnectable={isConnectable} className="opacity-0 w-10 h-10" />
      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} className="opacity-0 w-10 h-10" />
    </div>
  );
};

export default memo(HoldNode);