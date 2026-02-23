import { create } from 'zustand';

export interface PortfolioState {
  // Estados Base
  combo: number;
  activeProject: string | null;
  hasStarted: boolean;
  isMuted: boolean;
  isBgPlaying: boolean;
  bgVolume: number;
  particleBurst: { x: number; y: number; timestamp: number } | null;
  unlockedSections: { projects: boolean; contact: boolean };
  
  // Nuevos estados para interactividad (Preview y Latidos)
  hoveredProject: string | null;
  viewedProjects: Set<string>;

  // Funciones Base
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
  lockProjects: () => void;
  
  // Nuevas funciones
  setHoveredProject: (id: string | null) => void;
  markProjectAsViewed: (id: string) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  // Inicialización de Estados Base
  combo: 0,
  activeProject: null,
  hasStarted: false,
  isMuted: false,
  isBgPlaying: false,
  bgVolume: 0.05,
  particleBurst: null,
  unlockedSections: { projects: false, contact: false },
  
  // Inicialización de Nuevos Estados
  hoveredProject: null,
  viewedProjects: new Set(),

  // Lógica de Funciones Base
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
  lockProjects: () => set((state) => ({ unlockedSections: { ...state.unlockedSections, projects: false } })),
  
  // Lógica de Nuevas Funciones
  setHoveredProject: (id) => set({ hoveredProject: id }),
  markProjectAsViewed: (id) => set((state) => ({
    viewedProjects: new Set(state.viewedProjects).add(id)
  })),
}));