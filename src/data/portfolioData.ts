import type { Node, Edge } from 'reactflow';

// NÚCLEO CENTRAL (La columna principal)
export const initialNodes: Node[] = [
  {
    id: 'sobre-mi',
    type: 'hitCircle',
    position: { x: 300, y: -250 }, // Arriba al centro
    data: { 
      initial: 'GL', 
      title: 'SOBRE MÍ', 
      projectId: 'about',
      color: '#f472b6', // Rosa
      glow: '244, 114, 182',
      image: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?q=80&w=400&auto=format&fit=crop'
    },
  },
  {
    id: 'proyectos-slider',
    type: 'sliderNode',
    position: { x: 220, y: 0 }, // Centro exacto
    data: { title: 'PROYECTOS' },
  },
  {
    id: 'contacto',
    type: 'holdNode', 
    position: { x: 265, y: 250 }, // Abajo al centro
    data: { label: '3', title: 'CONTACTO', projectId: 'contact' },
  }
];

// PROYECTOS (Alrededor, esperando ser revelados)
export const projectNodes: Node[] = [
  {
    id: 'proj-tubit',
    type: 'hitCircle',
    position: { x: -50, y: -150 }, // Arriba a la izquierda
    data: { 
      initial: 'TB', 
      title: 'tubit.pc', 
      projectId: 'tubit',
      color: '#c084fc', // Violeta pastel
      glow: '192, 132, 252',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400&auto=format&fit=crop' 
    },
  },
  {
    id: 'proj-electroviale',
    type: 'hitCircle',
    position: { x: 650, y: -150 }, // Arriba a la derecha
    data: { 
      initial: 'EV', 
      title: 'electroviale', 
      projectId: 'electroviale',
      color: '#60a5fa', // Azul pastel
      glow: '96, 165, 250',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400&auto=format&fit=crop'
    },
  },
  {
    id: 'proj-rtek',
    type: 'hitCircle',
    position: { x: 650, y: 150 }, // Abajo a la derecha
    data: { 
      initial: 'RT', 
      title: 'rtek.dev', 
      projectId: 'rtek',
      color: '#4ade80', // Verde pastel
      glow: '74, 222, 128',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&auto=format&fit=crop'
    },
  },
];

export const initialEdges: Edge[] = [
  { id: 'edge-1', source: 'sobre-mi', target: 'proyectos-slider', type: 'default', animated: true },
  { id: 'edge-2', source: 'proyectos-slider', target: 'contacto', type: 'default', animated: true },
];

export const projectEdges: Edge[] = [
  { id: 'edge-p1', source: 'proyectos-slider', target: 'proj-tubit', type: 'default', animated: true },
  { id: 'edge-p2', source: 'proyectos-slider', target: 'proj-electroviale', type: 'default', animated: true },
  { id: 'edge-p3', source: 'proyectos-slider', target: 'proj-rtek', type: 'default', animated: true },
];