// src/data/portfolioData.ts
import type { Node, Edge } from 'reactflow';

// --- NODOS INICIALES (Escalados para máxima visibilidad) ---
export const initialNodes: Node[] = [
  {
    id: 'sobre-mi',
    type: 'hitCircle',
    position: { x: -150, y: 50 }, 
    data: { 
      label: 'Sobre Mí', 
      projectId: 'about', 
      size: 320, 
      color: '#FFD1DC',
      subtitle: 'Desarrollador React & Node.js' 
    },
    zIndex: 100
  },
  {
    id: 'contacto',
    type: 'hitCircle',
    position: { x: -50, y: 500 }, 
    data: { 
      label: 'Contacto', 
      projectId: 'contact', 
      size: 280, 
      color: '#E0F2F1',
      subtitle: '¿Hablamos?'
    }, 
    zIndex: 100
  },
  {
    id: 'proyectos-slider',
    type: 'sliderNode',
    position: { x: 350, y: 300 }, 
    data: { 
      label: 'Proyectos', 
      targetId: 'proj-tubit', 
      color: '#E1BEE7' 
    }, 
    zIndex: 100
  }
];

export const initialEdges: Edge[] = [];

// --- NODOS REVELADOS (Proyectos) ---
export const projectNodes: Node[] = [
  {
    id: 'proj-tubit',
    type: 'hitCircle',
    position: { x: 850, y: 100 }, 
    data: { 
      label: 'Tubit.PC', 
      projectId: 'tubit', 
      size: 200, 
      color: '#F8BBD0',
      subtitle: 'E-Commerce' 
    }, 
    zIndex: 100
  },
  {
    id: 'proj-electro',
    type: 'hitCircle',
    position: { x: 800, y: 450 },
    data: { 
      label: 'ElectroViale', 
      projectId: 'electro', 
      size: 200, 
      color: '#FFF59D',
      subtitle: 'Landing Page' 
    }, 
    zIndex: 100
  },
  {
    id: 'proj-rtek',
    type: 'hitCircle',
    position: { x: 1200, y: 280 }, 
    data: { 
      label: 'Rtek Dev', 
      projectId: 'rtek', 
      size: 260, 
      color: '#A7FFEB',
      subtitle: 'Agencia de Software' 
    }, 
    zIndex: 100
  }
];

export const projectEdges: Edge[] = [
  { id: 'edge-p1', source: 'proyectos-slider', target: 'proj-tubit', animated: true, style: { stroke: '#F8BBD0', strokeWidth: 4 } },
  { id: 'edge-p2', source: 'proyectos-slider', target: 'proj-electro', animated: true, style: { stroke: '#FFF59D', strokeWidth: 4 } },
  { id: 'edge-p3', source: 'proj-tubit', target: 'proj-rtek', animated: true, style: { stroke: '#A7FFEB', strokeWidth: 4 } },
  { id: 'edge-p4', source: 'proj-electro', target: 'proj-rtek', animated: true, style: { stroke: '#A7FFEB', strokeWidth: 4 } },
];

// Base de datos compartida para el Modal y la Preview
export const projectsInfo: Record<string, any> = {
  about: { title: "Sobre Mí", subtitle: "Desarrollador React & Node.js", color: "#FFD1DC", tags: ["React", "Node.js", "TypeScript"] },
  tubit: { title: "tubit.pc", subtitle: "E-Commerce", color: "#F8BBD0", tags: ["React", "Tailwind", "Node.js"] },
  electro: { title: "ElectroViale", subtitle: "Landing Page", color: "#FFF59D", tags: ["Astro", "Framer Motion"] },
  rtek: { title: "Rtek Dev", subtitle: "Agencia de Software", color: "#A7FFEB", tags: ["Next.js", "Prisma"] },
  contact: { title: "Contacto", subtitle: "¿Hablamos?", color: "#E0F2F1", tags: ["Email", "LinkedIn"] }
};