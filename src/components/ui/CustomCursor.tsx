import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);

  // * RENDIMIENTO: Mutación Directa del DOM
  // useMotionValue rastrea valores fuera del ciclo de renderizado de React.
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // * FÍSICAS: Configuración del resorte (Spring)
  // Al envolver los valores en useSpring, el cursor nativo va en la posición exacta,
  // pero este div lo persigue con un retraso elástico, creando la "estela" de osu!
  const springConfig = { damping: 25, stiffness: 700, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Restamos 16px para que el centro del círculo (32x32) coincida con la punta del mouse real
      cursorX.set(e.clientX - 16); 
      cursorY.set(e.clientY - 16);
      if (!isVisible) setIsVisible(true);
    };

    // * EDGE CASE: Manejo de salida de ventana
    // Si el mouse sale del navegador, ocultamos el cursor para no dejarlo congelado en el borde.
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  return (
   <motion.div
      className="fixed top-0 left-0 w-6 h-6 rounded-full border-2 border-pink-400 z-[999] pointer-events-none mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        opacity: isVisible ? 1 : 0,
      }}
    />
  );
}