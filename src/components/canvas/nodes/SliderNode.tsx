import { memo, useState } from 'react';
// IMPORTAMOS useReactFlow para controlar la cámara
import { Handle, Position, type NodeProps, useReactFlow } from 'reactflow';
import { motion, useAnimation } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const SliderNode = ({ data, isConnectable }: NodeProps) => {
  const unlockProjects = usePortfolioStore((state) => state.unlockProjects);
  const isUnlocked = usePortfolioStore((state) => state.unlockedSections.projects);
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);

  const controls = useAnimation();
  const [completed, setCompleted] = useState(isUnlocked);
  const beatDuration = 1.33; 

  // HOOK DE LA CÁMARA CINEMÁTICA
  const { fitView } = useReactFlow();

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x > 140 && !completed) {
      setCompleted(true);
      unlockProjects();
      controls.start({ x: 176 });

      // EFECTO REVELACIÓN: Se va la cámara para atrás para mostrar todo
      setTimeout(() => {
        fitView({ duration: 2500, padding: 0.2 }); 
      }, 500);

    } else if (!completed) {
      controls.start({ x: 0 });
    }
  };

  return (
    // LA CLASE 'nodrag' ES VITAL: Evita que al arrastrar el slider, se arrastre el canvas
    <div className="nodrag relative flex items-center w-64 h-24 bg-slate-900/90 rounded-full border-[4px] border-slate-700 p-2 shadow-[0_0_20px_rgba(0,0,0,0.6)] backdrop-blur-md overflow-hidden">
      
      {/* Texto centrado con colores Neón */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <span className={`font-black tracking-widest text-sm uppercase transition-colors duration-500 drop-shadow-[0_2px_4px_rgba(0,0,0,1)] ${completed ? 'text-cyan-400' : 'text-slate-400'}`}>
          {completed ? 'Desbloqueado' : 'Desliza »'}
        </span>
      </div>

      {/* Contenedor Draggable */}
      <motion.div
        drag={completed ? false : "x"}
        dragConstraints={{ left: 0, right: 176 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        // ESTO TAMBIÉN AYUDA: Evita que el clic se filtre al canvas de atrás
        onPointerDown={(e) => e.stopPropagation()} 
        animate={controls}
        initial={{ x: completed ? 176 : 0 }}
        className="z-10 relative flex items-center justify-center w-16 h-16"
      >
        <motion.div
          animate={{ scale: isBgPlaying && !completed ? [1, 1.05, 1] : 1 }}
          transition={{ repeat: isBgPlaying && !completed ? Infinity : 0, duration: beatDuration, ease: "easeInOut" }}
          whileHover={!completed ? { scale: 1.1 } : {}}
          whileTap={!completed ? { scale: 0.9, cursor: "grabbing" } : {}}
          className={`w-16 h-16 rounded-full border-[4px] flex flex-col items-center justify-center transition-all duration-300
            ${completed 
              ? 'bg-cyan-500 border-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.6)] cursor-default' 
              : 'bg-slate-900 border-pink-400 shadow-[0_0_15px_rgba(244,143,177,0.4)] cursor-grab'
            }
          `}
        >
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 rounded-t-full pointer-events-none"></div>
          <span className="text-white font-black text-2xl drop-shadow-md pointer-events-none">
            {completed ? '✦' : '»'}
          </span>
        </motion.div>
      </motion.div>

      <Handle type="target" position={Position.Left} isConnectable={isConnectable} className="opacity-0" />
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} className="opacity-0" />
    </div>
  );
};

export default memo(SliderNode);