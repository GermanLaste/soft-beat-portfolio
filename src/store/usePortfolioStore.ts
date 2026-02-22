import { create } from 'zustand';

interface PortfolioState {
  combo: number;
  activeProject: string | null;
  isMuted: boolean;
  particleBurst: { x: number; y: number; timestamp: number } | null;
  
  // * NUEVO: Control de progresión del portfolio
  unlockedSections: {
    projects: boolean;
    contact: boolean;
  };

  incrementCombo: () => void;
  resetCombo: () => void;
  setActiveProject: (id: string | null) => void;
  toggleMute: () => void;
  triggerParticleBurst: (x: number, y: number) => void;
  clearParticleBurst: () => void;
  
  // * NUEVAS ACCIONES: Para desbloquear contenido
  unlockProjects: () => void;
  unlockContact: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  combo: 0,
  activeProject: null,
  isMuted: false,
  particleBurst: null,
  
  // Inicialmente, solo "Sobre Mí" está disponible (no necesita estar aquí porque siempre es visible)
  unlockedSections: {
    projects: false,
    contact: false,
  },

  incrementCombo: () => set((state) => ({ combo: state.combo + 1 })),
  resetCombo: () => set({ combo: 0 }),
  setActiveProject: (id) => set({ activeProject: id }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  triggerParticleBurst: (x, y) => set({ particleBurst: { x, y, timestamp: Date.now() } }),
  clearParticleBurst: () => set({ particleBurst: null }),
  
  // Funciones para actualizar el progreso
  unlockProjects: () => set((state) => ({ unlockedSections: { ...state.unlockedSections, projects: true } })),
  unlockContact: () => set((state) => ({ unlockedSections: { ...state.unlockedSections, contact: true } })),
}));