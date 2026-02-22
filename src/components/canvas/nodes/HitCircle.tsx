import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const HitCircle = ({ data, isConnectable }: NodeProps) => {
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);

  // LA MAGIA DE LA SINCRONIZACIÓN:
  // Cambiá este valor según los BPM de tu bg-music.mp3
  // Ej: Si tu música es de 128 BPM -> 60 / 128 = 0.468 segundos.
  // Si querés que lata a "mitad de tiempo", lo multiplicás por 2.
  const beatDuration = 1.33; 

  return (
    <div className="relative flex items-center justify-center group">
      
      {/* EL EFECTO BURBUJA RESTAURADO (Approach Circle) */}
      {/* Está posicionado en z-0 para quedarse detrás del nodo y no molestar */}
      {isBgPlaying && (
        <motion.div 
          className="absolute inset-0 rounded-full border-[3px] border-pink-400 pointer-events-none z-0" 
          animate={{ 
            scale: [1, 1.6],     // Crece hacia afuera
            opacity: [0.6, 0]    // Se desvanece a medida que crece
          }} 
          transition={{ 
            repeat: Infinity, 
            duration: beatDuration, 
            ease: "easeOut" 
          }}
        />
      )}

      {/* EL NODO PRINCIPAL SÓLIDO (Jamás se vuelve invisible) */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ 
          // Un latido muy sutil que acompaña a la burbuja
          scale: isBgPlaying ? [1, 1.05, 1] : 1 
        }}
        transition={{
          repeat: isBgPlaying ? Infinity : 0, 
          duration: beatDuration, 
          ease: "easeInOut" 
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        // Nota el z-10 acá, esto asegura que la burbuja pase por detrás
        className="w-24 h-24 rounded-full bg-slate-900 border-[4px] border-pink-400 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(244,143,177,0.5)] z-10 relative overflow-hidden cursor-pointer"
      >
        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/5 rounded-t-full pointer-events-none"></div>
        
        <span className="text-3xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] z-20 pointer-events-none">
          {data.label || '1'}
        </span>
      </motion.div>

      {/* Título flotante */}
      <div className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-pink-200 font-bold tracking-wider text-sm whitespace-nowrap drop-shadow-md pointer-events-none z-30">
        {data.title || 'PROYECTO'}
      </div>

      <Handle type="target" position={Position.Left} isConnectable={isConnectable} className="opacity-0 w-10 h-10" />
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} className="opacity-0 w-10 h-10" />
    </div>
  );
};

export default memo(HitCircle);