// src/components/canvas/nodes/DecorativeNode.tsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useReactFlow } from 'reactflow';
import { useAudio } from '@/hooks/useAudio';

export default function DecorativeNode({ id, data }: { id: string, data: any }) {
  const incrementCombo = usePortfolioStore((state) => state.incrementCombo);
  const triggerParticleBurst = usePortfolioStore((state) => state.triggerParticleBurst);
  const { setNodes } = useReactFlow();
  const [isPopped, setIsPopped] = useState(false);

  const playPopSound = useAudio('/sounds/hit-sound.mp3', 0.2);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    if (isPopped) return;
    
    playPopSound(); 
    incrementCombo();
    triggerParticleBurst(e.clientX, e.clientY);
    setIsPopped(true);
    
    setTimeout(() => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
    }, 300);
  };

  useEffect(() => {
    const lifespan = 4000 + Math.random() * 2000;
    const timer = setTimeout(() => {
      setIsPopped(true);
      setTimeout(() => {
        setNodes((nds) => nds.filter((n) => n.id !== id));
      }, 300);
    }, lifespan);
    return () => clearTimeout(timer);
  }, [id, setNodes]);

  return (
    <AnimatePresence>
      {!isPopped && (
        <motion.div
          onClick={handleClick}
          initial={{ scale: 0, opacity: 0 }}
          // UX: Opacidad alta (0.9) para que sea muy visible, con un latido sutil
          animate={{ 
            scale: [1, 1.05, 1], 
            opacity: 0.9, 
            transition: { duration: 1.5, repeat: Infinity }
          }} 
          exit={{ scale: 1.5, opacity: 0, filter: "brightness(1.5)", transition: { duration: 0.15 } }}
          whileHover={{ scale: 1.2, opacity: 1 }} 
          whileTap={{ scale: 0.8 }}
          // UX: Borde blanco sólido para resaltar sobre el fondo oscuro
          className="rounded-full cursor-crosshair flex items-center justify-center shadow-lg"
          style={{
            width: data.size,
            height: data.size,
            backgroundColor: data.color, 
            border: `3px solid white`, 
            boxShadow: `0 0 15px ${data.color}80`
          }}
        >
          {/* Circulo interno clásico de juego de ritmo */}
          <div className="w-[40%] h-[40%] rounded-full bg-white opacity-40 pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}