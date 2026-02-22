import { create } from 'zustand';

interface PortfolioState {
  combo: number;
  activeProject: string | null;
  
  // Audio & Game State
  hasStarted: boolean;
  isMuted: boolean;
  isBgPlaying: boolean;
  bgVolume: number;
  
  particleBurst: { x: number; y: number; timestamp: number } | null;
  unlockedSections: {
    projects: boolean;
    contact: boolean;
  };

  // Actions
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
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  combo: 0,
  activeProject: null,
  
  hasStarted: false,
  isMuted: false,
  isBgPlaying: false,
  bgVolume: 0.15, // Empieza en 15% para que sea música ambiental
  
  particleBurst: null,
  unlockedSections: {
    projects: false,
    contact: false,
  },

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
}));