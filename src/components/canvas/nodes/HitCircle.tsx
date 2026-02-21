import { Handle, Position, type NodeProps } from 'reactflow';
import { motion } from 'framer-motion';

export type HitCircleData = {
  label: string;
  projectId: string;
};

export default function HitCircle({ data, isConnectable }: NodeProps<HitCircleData>) {
  return (
    <div className="relative flex items-center justify-center w-24 h-24">
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} className="opacity-0" />

      <motion.div
        className="absolute w-full h-full rounded-full border-4 border-accent/50 pointer-events-none"
        initial={{ scale: 1.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
      />

      {/* * PREVENCIÓN DE ERRORES: Quitamos el onClick nativo.
        * React Flow manejará el evento desde el componente padre. 
        */}
      <motion.button
        className="relative z-10 w-20 h-20 bg-primary border-4 border-white rounded-full flex items-center justify-center shadow-lg cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <span className="text-text font-bold text-sm text-center leading-tight p-1 select-none pointer-events-none">
          {data.label}
        </span>
      </motion.button>

      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} className="opacity-0" />
    </div>
  );
}