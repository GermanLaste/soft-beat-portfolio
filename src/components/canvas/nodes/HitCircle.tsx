import { Handle, Position } from 'reactflow';
import { motion } from 'framer-motion';

export default function HitCircle({ data }: { data: any }) {
  // Valores por defecto escalables
  const size = data.size || 150; 
  const color = data.color || '#FFD1DC'; // Rosa pastel por defecto
  const labelSize = size > 200 ? 'text-4xl' : 'text-xl';

  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.9 }}
      className="relative rounded-full flex items-center justify-center cursor-pointer shadow-[0_0_30px_rgba(0,0,0,0.5)] border-[4px] backdrop-blur-md transition-colors"
      style={{ 
        width: size, 
        height: size, 
        borderColor: color,
        backgroundColor: `${color}20`, // 20 es opacidad en hex (aprox 12%)
        boxShadow: `0 0 40px ${color}40, inset 0 0 20px ${color}20`
      }}
    >
      <div 
        className={`font-black uppercase tracking-widest text-center z-10`}
        style={{ color: color }}
      >
        <span className={labelSize}>{data.label}</span>
      </div>

      {/* Círculo de approach ring simulado */}
      <motion.div 
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute inset-0 rounded-full border-2 z-0"
        style={{ borderColor: color, opacity: 0.5 }}
      />

      <Handle type="target" position={Position.Left} className="opacity-0" />
      <Handle type="source" position={Position.Right} className="opacity-0" />
    </motion.div>
  );
}