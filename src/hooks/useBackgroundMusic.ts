import { useEffect, useRef } from 'react';
import { Howl } from 'howler';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function BGMPlayer() {
  const isBgPlaying = usePortfolioStore((state) => state.isBgPlaying);
  const bgVolume = usePortfolioStore((state) => state.bgVolume);
  const isMuted = usePortfolioStore((state) => state.isMuted);
  const howlRef = useRef<Howl | null>(null);

  // Inicializamos el audio
  useEffect(() => {
    howlRef.current = new Howl({
      src: ['/sounds/bg-music.mp3'], 
      loop: true,
      volume: bgVolume,
      mute: isMuted,
    });

    return () => {
      howlRef.current?.unload();
    };
  }, []); // Se ejecuta solo al montar

  // Escuchamos el Play/Pause
  useEffect(() => {
    if (howlRef.current) {
      if (isBgPlaying && !howlRef.current.playing()) {
        howlRef.current.play();
      } else if (!isBgPlaying && howlRef.current.playing()) {
        howlRef.current.pause();
      }
    }
  }, [isBgPlaying]);

  // Escuchamos el volumen
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.volume(bgVolume);
    }
  }, [bgVolume]);

  // Escuchamos el Mute general
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.mute(isMuted);
    }
  }, [isMuted]);

  return null; // No renderiza nada, solo maneja lógica
}