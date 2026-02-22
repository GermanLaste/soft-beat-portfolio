import { useEffect } from 'react';
import { useReactFlow } from 'reactflow';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function CameraController() {
  const { fitView } = useReactFlow();
  const isProjectsUnlocked = usePortfolioStore((state) => state.unlockedSections.projects);

  useEffect(() => {
    // Un solo timer para manejar ambos movimientos
    const transitionTimer = setTimeout(() => {
      if (isProjectsUnlocked) {
        // MODO PANORÁMICO: Revelar los proyectos
        fitView({ 
          duration: 1200, 
          padding: 0.1 
        });
      } else {
        // MODO ENFOQUE: Volver a los 3 nodos iniciales
        fitView({ 
          nodes: [{ id: 'sobre-mi' }, { id: 'contacto' }, { id: 'proyectos-slider' }], 
          duration: 1200, 
          padding: 0.15 
        });
      }
    }, 300); // Pequeño delay para que la burbuja termine de moverse
    
    return () => clearTimeout(transitionTimer);
  }, [isProjectsUnlocked, fitView]);

  return null;
}