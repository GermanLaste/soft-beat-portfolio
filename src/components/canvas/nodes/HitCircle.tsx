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
      
      {/* (El código de la burbuja/anillo exterior que ya tenías, dejalo acá) */}
      {/* ... */}

      {/* EL NODO PRINCIPAL MEJORADO */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ 
          scale: isBgPlaying ? [1, 1.03, 1] : 1,
          // Agregamos un leve resplandor constante si hay música
          boxShadow: isBgPlaying ? "0 0 25px rgba(244,143,177,0.3)" : "0 0 15px rgba(244,143,177,0.2)"
        }}
        transition={{ repeat: isBgPlaying ? Infinity : 0, duration: beatDuration, ease: "easeInOut" }}
        whileHover={{ 
          scale: 1.15, // Un poco más grande al hover
          // ¡Acá está la magia! Un glow súper intenso al pasar el mouse
          boxShadow: "0 0 50px rgba(244,143,177,0.8), inset 0 0 20px rgba(244,143,177,0.5)"
        }}
        whileTap={{ scale: 0.9, boxShadow: "0 0 10px rgba(244,143,177,0.5)" }}
        // Agregamos transición rápida a las sombras
        className="w-24 h-24 rounded-full border-[3px] border-pink-400/80 flex flex-col items-center justify-center z-10 relative overflow-hidden cursor-pointer group/circle bg-slate-950 transition-all duration-200 ease-out"
      >
        {/* IMAGEN: Más visible por defecto, brillante al hover */}
        {data.image && (
          <img 
            src={data.image} 
            alt={data.title}
            // Opacidad base 50% (antes 30%), Hover 90% (antes 60%). Agregamos un filtro de brillo al hover.
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover/circle:opacity-90 group-hover/circle:brightness-125 transition-all duration-300"
          />
        )}

        {/* GRADIENTE: Se va casi por completo al hover para revelar la imagen */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/20 group-hover/circle:opacity-20 transition-opacity duration-300"></div>

        {/* Reflejo superior sutil */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/5 rounded-t-full pointer-events-none group-hover/circle:bg-white/10 transition-colors"></div>
        
        {/* INICIALES: Se vuelven transparentes al hover para no tapar la imagen */}
        <span className="text-2xl font-black text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,1)] z-20 pointer-events-none tracking-widest group-hover/circle:opacity-30 transition-opacity duration-300">
          {data.initial || '✦'}
        </span>
      </motion.div>

      {/* Título flotante (bien pegado) */}
      <div className="absolute -bottom-5 flex flex-col items-center pointer-events-none z-30">
        <span className="text-pink-200/80 font-bold tracking-wider text-sm whitespace-nowrap drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] group-hover:text-pink-100 transition-colors">
          {data.title || 'PROYECTO'}
        </span>
      </div>

      <Handle type="target" position={Position.Left} isConnectable={isConnectable} className="opacity-0 w-10 h-10" />
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} className="opacity-0 w-10 h-10" />
    </div>
  );
};

export default memo(HitCircle);