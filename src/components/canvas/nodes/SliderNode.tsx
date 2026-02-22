import { Handle, Position } from 'reactflow';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SliderNode({ data }: { data: any }) {
  const unlockProjects = usePortfolioStore((state) => state.unlockProjects);
  const lockProjects = usePortfolioStore((state) => state.lockProjects); // <-- Nueva función
  const isUnlocked = usePortfolioStore((state) => state.unlockedSections.projects);
  const [isDragging, setIsDragging] = useState(false);

  const color = data.color || '#E1BEE7'; 

  const handleDragEnd = (event: any, info: any) => {
    setIsDragging(false);
    
    // Si estaba bloqueado y se deslizó fuerte hacia la DERECHA
    if (!isUnlocked && info.offset.x > 80) {
      unlockProjects();
    } 
    // Si estaba desbloqueado y se deslizó fuerte hacia la IZQUIERDA
    else if (isUnlocked && info.offset.x < -80) {
      lockProjects();
    }
  };

  return (
    <div 
      className="relative flex items-center p-2 rounded-full shadow-[0_0_25px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors"
      style={{ 
        width: 250, 
        height: 80,
        backgroundColor: `${color}15`,
        border: `2px solid ${color}40`
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.span 
          animate={{ opacity: isDragging ? 0.3 : 0.8 }}
          className="font-bold uppercase tracking-widest text-sm"
          style={{ color: color }}
        >
          {/* Cambia el texto dependiendo del estado */}
          {isUnlocked ? '<- Volver' : 'Explorar ->'}
        </motion.span>
      </div>

      <motion.div
        drag="x"
        // Los límites de arrastre se mantienen iguales, pero ahora el drag siempre está activo
        dragConstraints={{ left: 0, right: 170 }}
        dragElastic={0.1}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        // Fuerza a la burbuja a estar en la derecha o izquierda según el estado
        animate={{ x: isUnlocked ? 170 : 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-16 h-16 rounded-full flex items-center justify-center z-10 shadow-lg cursor-grab active:cursor-grabbing"
        style={{ 
          backgroundColor: color,
          boxShadow: `0 0 20px ${color}80`
        }}
      >
        <motion.span 
          // Rota la flecha 180 grados de forma fluida cuando se desbloquea
          animate={{ rotate: isUnlocked ? 180 : 0 }}
          className="text-slate-900 font-black text-xl select-none"
        >
          »
        </motion.span>
      </motion.div>

      <Handle type="target" position={Position.Left} className="opacity-0" />
      <Handle type="source" position={Position.Right} className="opacity-0" />
    </div>
  );
}