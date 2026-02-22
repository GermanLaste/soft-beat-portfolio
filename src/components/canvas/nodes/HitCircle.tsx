import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { motion } from 'framer-motion';

const HitCircle = ({ data, isConnectable }: NodeProps) => {
  return (
    <div className="relative flex items-center justify-center group">
      {/* Anillo de aproximación (Approach Circle) latiendo en el fondo */}
      <div 
        className="absolute inset-0 rounded-full border-2 border-pink-300 animate-ping opacity-60" 
        style={{ animationDuration: '1.5s' }}
      ></div>

      {/* Círculo principal interactivo */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }} // Empieza invisible y pequeño
        animate={{ scale: 1, opacity: 1 }} // Crece hasta su tamaño normal
        transition={{ type: 'spring', bounce: 0.6, duration: 0.8 }} // Efecto rebote suave
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.85 }}
        className="w-24 h-24 rounded-full bg-slate-900 border-[6px] border-pink-300 flex flex-col items-center justify-center shadow-[0_0_25px_rgba(244,143,177,0.5)] z-10 relative overflow-hidden"
      >
        {/* Reflejo superior para darle un sutil efecto de volumen/cristal */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 rounded-t-full"></div>
        
        {/* Número de Combo o ID del proyecto */}
        <span className="text-4xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] z-20">
          {data.label || '1'}
        </span>
      </motion.div>

      {/* Etiqueta flotante con el nombre del proyecto (aparece en hover) */}
      <div className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-pink-200 font-bold tracking-wider text-sm whitespace-nowrap drop-shadow-md">
        {data.title || 'PROYECTO'}
      </div>

      {/* Handles invisibles pero masivos para facilitar la conexión por debajo */}
      {/* Handles invisibles (Puntos de anclaje) */}
      <Handle 
        type="target" 
        position={Position.Left} /* Mejor que salgan de los costados en un flow horizontal */
        isConnectable={isConnectable} 
        className="opacity-0" 
      />
      <Handle 
        type="source" 
        position={Position.Right} 
        isConnectable={isConnectable} 
        className="opacity-0" 
      />
    </div>
  );
};

export default memo(HitCircle);