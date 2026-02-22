import { useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadFull } from 'tsparticles';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function ParticlesEffect() {
  const [init, setInit] = useState(false);
  const particleBurst = usePortfolioStore((state) => state.particleBurst);

  useEffect(() => {
    // Inicializamos el motor de tsParticles
    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => setInit(true));
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles-burst"
      className="absolute inset-0 pointer-events-none z-40" // pointer-events-none es crucial
      options={{
        fullScreen: { enable: false },
        particles: {
          number: { value: 0 }, // El lienzo empieza vacío
          color: { value: ["#f472b6", "#fbcfe8", "#bae6fd", "#ffffff"] }, // Tonos pastel
          shape: { type: "circle" },
          opacity: { 
            value: { min: 0, max: 1 },
            animation: { enable: true, speed: 2, sync: false, destroy: "min" }
          },
          size: { value: { min: 4, max: 8 } },
          move: {
            enable: true,
            speed: { min: 15, max: 30 },
            direction: "none",
            outModes: { default: "destroy" } // Las partículas mueren al salir o al perder opacidad
          }
        },
        // Configuramos el emisor dinámicamente si hay coordenadas
        emitters: particleBurst ? {
          direction: "none",
          life: { count: 1, duration: 0.1, delay: 0 }, // Explota una sola vez de forma instantánea
          rate: { delay: 0.1, quantity: 25 }, // Dispara 25 partículas
          size: { width: 0, height: 0 }, // Desde un punto exacto
          position: {
            x: (particleBurst.x / window.innerWidth) * 100,
            y: (particleBurst.y / window.innerHeight) * 100
          }
        } : []
      }}
    />
  );
}