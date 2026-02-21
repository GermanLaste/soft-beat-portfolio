import { create } from 'zustand';

interface PortfolioState {
  combo: number;
  activeProject: string | null;
  isMuted: boolean;
  
  // * NUEVO ESTADO para Partículas
  particleBurst: { x: number; y: number; timestamp: number } | null;

  incrementCombo: () => void;
  resetCombo: () => void;
  setActiveProject: (id: string | null) => void;
  toggleMute: () => void;

  // * NUEVA ACCIÓN para Partículas
  triggerParticleBurst: (x: number, y: number) => void;
  clearParticleBurst: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  combo: 0,
  activeProject: null,
  isMuted: false,
  particleBurst: null, // Inicialmente no hay explosión

  incrementCombo: () => set((state) => ({ combo: state.combo + 1 })),
  resetCombo: () => set({ combo: 0 }),
  setActiveProject: (id) => set({ activeProject: id }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),

  // Acción para disparar las partículas con las coordenadas del clic
  triggerParticleBurst: (x, y) => set({ particleBurst: { x, y, timestamp: Date.now() } }),
  clearParticleBurst: () => set({ particleBurst: null }), // Limpiamos el burst para la próxima
}));