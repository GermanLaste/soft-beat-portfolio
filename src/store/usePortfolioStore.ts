import { create } from 'zustand';

interface PortfolioState {
  // ... (deja lo que ya tenías)
  combo: number;
  activeProject: string | null;
  hasStarted: boolean;
  isMuted: boolean;
  isBgPlaying: boolean;
  bgVolume: number;
  particleBurst: { x: number; y: number; timestamp: number } | null;
  unlockedSections: { projects: boolean; contact: boolean };

  // ... (tus otras funciones)
  startGame: () => void;
  incrementCombo: () => void;
  resetCombo: () => void;
  setActiveProject: (id: string | null) => void;
  toggleMute: () => void;
  toggleBgMusic: () => void;
  setBgVolume: (vol: number) => void;
  triggerParticleBurst: (x: number, y: number) => void;
  clearParticleBurst: () => void;
  unlockProjects: () => void;
  unlockContact: () => void;
  
  // ---> AGREGAR ESTA LÍNEA <---
  lockProjects: () => void; 
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  // ... (tus estados iniciales)
  combo: 0,
  activeProject: null,
  hasStarted: false,
  isMuted: false,
  isBgPlaying: false,
  bgVolume: 0.15,
  particleBurst: null,
  unlockedSections: { projects: false, contact: false },

  // ... (tus funciones anteriores)
  startGame: () => set({ hasStarted: true, isBgPlaying: true }),
  incrementCombo: () => set((state) => ({ combo: state.combo + 1 })),
  resetCombo: () => set({ combo: 0 }),
  setActiveProject: (id) => set({ activeProject: id }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  toggleBgMusic: () => set((state) => ({ isBgPlaying: !state.isBgPlaying })),
  setBgVolume: (vol) => set({ bgVolume: vol }),
  triggerParticleBurst: (x, y) => set({ particleBurst: { x, y, timestamp: Date.now() } }),
  clearParticleBurst: () => set({ particleBurst: null }),
  unlockProjects: () => set((state) => ({ unlockedSections: { ...state.unlockedSections, projects: true } })),
  unlockContact: () => set((state) => ({ unlockedSections: { ...state.unlockedSections, contact: true } })),
  
  // ---> AGREGAR ESTA FUNCIÓN <---
  lockProjects: () => set((state) => ({ unlockedSections: { ...state.unlockedSections, projects: false } })),
}));