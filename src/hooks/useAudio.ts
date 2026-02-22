import { Howl } from 'howler';
import { useEffect, useRef, useCallback } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

/**
 * * PATRÓN DE DISEÑO: Custom Hook para Lógica Externa (Audio)
 * Centralizamos el manejo de la librería Howler.js.
 * Esto mantiene la lógica de audio fuera de los componentes de UI.
 */
export function useAudio(src: string, volume: number = 0.5) {
  const soundRef = useRef<Howl | null>(null);
  const isMuted = usePortfolioStore((state) => state.isMuted);

  // * RENDIMIENTO: Inicialización Única
  // El sonido solo se carga una vez cuando el componente que usa este hook se monta.
  useEffect(() => {
    soundRef.current = new Howl({
      src: [src],
      volume: volume,
      autoplay: false,
      loop: false,
    });

    return () => {
      soundRef.current?.unload(); // Limpiamos el sonido al desmontar el componente
    };
  }, [src, volume]);

  // * PREVENCIÓN DE ERRORES: Manejo del Mute
  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.mute(isMuted);
    }
  }, [isMuted]);

  // Función para reproducir el sonido de forma controlada
  // Función para reproducir el sonido de forma controlada
  const playSound = useCallback(() => {
    if (soundRef.current && !isMuted) { // <-- Quitamos el check de .playing()
      soundRef.current.play();
    }
  }, [isMuted]);

  return playSound;
}