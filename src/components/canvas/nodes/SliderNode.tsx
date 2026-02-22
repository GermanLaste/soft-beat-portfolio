import { memo, useState } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { motion, useAnimation } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const SliderNode = ({ data, isConnectable }: NodeProps) => {
  // Conectamos con el "Cerebro" (Zustand)
  const unlockProjects = usePortfolioStore((state) => state.unlockProjects);
  const isUnlocked = usePortfolioStore((state) => state.unlockedSections.projects);
  
  // Controles de animación manual para Framer Motion
  const controls = useAnimation();
  const [completed, setCompleted] = useState(isUnlocked);

  // Lógica para evaluar el arrastre (Drag)
  const handleDragEnd = (event: any, info: any) => {
    // La pista mide unos 256px y la burbuja 64px. 
    // Si el usuario la arrastra más de 140px hacia la derecha, consideramos que acertó.
    if (info.offset.x > 140 && !completed) {
      setCompleted(true);
      unlockProjects(); // ¡Desbloqueamos el contenido en el estado global!
      
      // Anclamos la burbuja al final de la pista
      controls.start({ x: 176 }); 
    } else if (!completed) {
      // Si no llegó lo suficientemente lejos, la burbuja vuelve al inicio elásticamente
      controls.start({ x: 0 });
    }
  };

  return (
    <div className="relative flex items-center w-64 h-24 bg-slate-900/80 rounded-full border-[4px] border-slate-700 p-2 shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur-md overflow-hidden">
      
      {/* Texto de fondo en la pista */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <span className={`font-black tracking-widest text-sm uppercase transition-colors duration-500 ${completed ? 'text-green-400' : 'text-slate-500'}`}>
          {completed ? 'Desbloqueado' : 'Desliza »'}
        </span>
      </div>

      {/* La Burbuja Interactiva */}
      <motion.div
        // Si ya se completó, deshabilitamos el drag
        drag={completed ? false : "x"}
        // Restringimos el movimiento para que no se salga de la pista
        dragConstraints={{ left: 0, right: 176 }}
        dragElastic={0.1} // Le da esa sensación de "goma" al chocar con los bordes
        onDragEnd={handleDragEnd}
        animate={controls}
        initial={{ x: completed ? 176 : 0 }}
        whileHover={!completed ? { scale: 1.05 } : {}}
        whileTap={!completed ? { scale: 0.95, cursor: "grabbing" } : {}}
        className={`w-16 h-16 rounded-full border-[6px] flex flex-col items-center justify-center cursor-grab z-10 relative shadow-[0_0_20px_rgba(244,143,177,0.8)] transition-colors duration-300
          ${completed ? 'bg-green-400 border-green-200' : 'bg-slate-900 border-pink-300'}
        `}
      >
        {/* Reflejo superior para el efecto de volumen estilo Hit Circle */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 rounded-t-full pointer-events-none"></div>
        
        {/* Ícono de la burbuja */}
        <span className="text-white font-black text-2xl drop-shadow-md pointer-events-none">
          {completed ? '✓' : '»'}
        </span>
      </motion.div>

      {/* Handles invisibles para las conexiones de React Flow */}
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} className="opacity-0" />
      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} className="opacity-0" />
    </div>
  );
};

export default memo(SliderNode);