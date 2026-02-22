import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore'; // <-- 1. Importamos el store

const HitCircle = ({ data, isConnectable }: NodeProps) => {
  // <-- 2. Leemos si la música está activa
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);

  return (
    <div className="relative flex items-center justify-center group">
      
      {/* 3. APPROACH CIRCLE (Solo se activa si suena la música) */}
      {isBgPlaying && (
        <motion.div 
          className="absolute inset-0 rounded-full border-2 border-pink-400 pointer-events-none" 
          animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
          transition={{ 
            repeat: Infinity, 
            duration: 0.6, // <-- Ajustá esto según los BPM de tu canción (ej: 0.5 = 120BPM)
            ease: "easeOut" 
          }}
        />
      )}

      {/* Círculo principal interactivo con "Latido" */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        // Si hay música, hace el latido. Si no, se queda quieto en scale 1.
        animate={
          isBgPlaying 
            ? { scale: [1, 1.05, 1], opacity: 1 } 
            : { scale: 1, opacity: 1 }
        }
        transition={
          isBgPlaying
            ? { repeat: Infinity, duration: 0.6, ease: "easeInOut" } // Mismo ritmo que el anillo
            : { type: 'spring', bounce: 0.6, duration: 0.8 }
        }
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.85 }}
        className="w-24 h-24 rounded-full bg-slate-900 border-[6px] border-pink-300 flex flex-col items-center justify-center shadow-[0_0_25px_rgba(244,143,177,0.5)] z-10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 rounded-t-full pointer-events-none"></div>
        
        <span className="text-4xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] z-20 pointer-events-none">
          {data.label || '1'}
        </span>
      </motion.div>

      <div className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-pink-200 font-bold tracking-wider text-sm whitespace-nowrap drop-shadow-md pointer-events-none z-30">
        {data.title || 'PROYECTO'}
      </div>

      {/* Handles para las conexiones de Flow (en los laterales) */}
      <Handle type="target" position={Position.Left} isConnectable={isConnectable} className="opacity-0 w-10 h-10" />
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} className="opacity-0 w-10 h-10" />
    </div>
  );
};

export default memo(HitCircle);