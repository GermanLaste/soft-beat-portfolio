import { useEffect, useRef } from 'react';
import { Howl } from 'howler';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function BGMPlayer() {
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);
  const bgVolume = usePortfolioStore((state) => state.bgVolume);
  const isMuted = usePortfolioStore((state) => state.isMuted);
  const howlRef = useRef<Howl | null>(null);

  // Inicializamos el audio una sola vez
  useEffect(() => {
    howlRef.current = new Howl({
      src: ['/sounds/bg-music.mp3'], // Asegurate de poner tu pista acá
      loop: true,
      volume: bgVolume,
      mute: isMuted,
    });

    return () => {
      howlRef.current?.unload();
    };
  }, []); // Se ejecuta solo al montar

  // Escuchamos si el usuario le dio a PLAY o PAUSE en la TopBar
  useEffect(() => {
    if (howlRef.current) {
      if (isBgPlaying && !howlRef.current.playing()) {
        howlRef.current.play();
      } else if (!isBgPlaying && howlRef.current.playing()) {
        howlRef.current.pause();
      }
    }
  }, [isBgPlaying]);

  // Escuchamos los cambios en el slider de volumen
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.volume(bgVolume);
    }
  }, [bgVolume]);

  // Escuchamos el botón de Mute general (el del HUD)
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.mute(isMuted);
    }
  }, [isMuted]);

  return null; // Este componente es 100% lógico, no renderiza nada visual
}