import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const HitCircle = ({ data, isConnectable }: NodeProps) => {
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);
  // Traemos la función para abrir el modal al hacer clic
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);
  
  const beatDuration = 1.33; 

  return (
    <div className="relative flex items-center justify-center group">
      
      {/* EL EFECTO BURBUJA EXPANSIVA */}
      {isBgPlaying && (
        <motion.div 
          className="absolute inset-0 rounded-full border-[3px] border-pink-400 pointer-events-none z-0" 
          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }} 
          transition={{ repeat: Infinity, duration: beatDuration, ease: "easeOut" }}
        />
      )}

      {/* EL NODO PRINCIPAL (Botón Interactivo) */}
      {/* EL NODO PRINCIPAL SÓLIDO */}
      <motion.div
        onClick={() => setActiveProject(data.projectId)} 
        initial={{ scale: 0 }}
        animate={{ 
          scale: isBgPlaying ? [1, 1.03, 1] : 1,
          // Lee el color de neón dinámico (RGB) o usa rosa por defecto
          boxShadow: isBgPlaying 
            ? `0 0 25px rgba(${data.glow || '244,114,182'}, 0.4)` 
            : `0 0 15px rgba(${data.glow || '244,114,182'}, 0.2)`
        }}
        transition={{ repeat: isBgPlaying ? Infinity : 0, duration: beatDuration, ease: "easeInOut" }}
        whileHover={{ 
          scale: 1.15,
          boxShadow: `0 0 50px rgba(${data.glow || '244,114,182'}, 0.8), inset 0 0 20px rgba(${data.glow || '244,114,182'}, 0.5)`
        }}
        whileTap={{ scale: 0.9 }}
        style={{ borderColor: data.color || '#f472b6' }} // Borde de color pastel dinámico
        className="w-24 h-24 rounded-full border-[3px] flex flex-col items-center justify-center z-10 relative overflow-hidden cursor-pointer group/circle bg-slate-950 transition-all duration-200 ease-out"
      >
        {/* IMAGEN DE FONDO (Si existe en los datos) */}
        {data.image && (
          <img 
            src={data.image} 
            alt={data.title}
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover/circle:opacity-90 group-hover/circle:brightness-125 transition-all duration-300"
          />
        )}

        {/* GRADIENTE (Oscurece la imagen para que se lea el texto, desaparece al hover) */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/20 group-hover/circle:opacity-20 transition-opacity duration-300"></div>

        {/* REFLEJO SUPERIOR (Estilo cristal) */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/5 rounded-t-full pointer-events-none group-hover/circle:bg-white/10 transition-colors"></div>
        
        {/* INICIALES (Reemplazan a los números, desaparecen al hover para mostrar la foto) */}
        <span className="text-2xl font-black text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,1)] z-20 pointer-events-none tracking-widest group-hover/circle:opacity-0 transition-opacity duration-300">
          {data.initial || '✦'}
        </span>
      </motion.div>

      {/* TÍTULO FLOTANTE (Bien pegado a la burbuja) */}
      <div className="absolute -bottom-6 flex flex-col items-center pointer-events-none z-30">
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