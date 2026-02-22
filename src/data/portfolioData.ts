import type { Node, Edge } from 'reactflow';

// Las 3 opciones principales centradas al inicio
export const initialNodes: Node[] = [
  {
    id: 'sobre-mi',
    type: 'hitCircle',
    position: { x: 250, y: -150 },
    data: { 
      initial: 'GL', 
      title: 'SOBRE MÍ', 
      projectId: 'about',
      image: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?q=80&w=400&auto=format&fit=crop'
    },
  },
  {
    id: 'proyectos-slider',
    type: 'sliderNode',
    position: { x: 170, y: 0 }, // Antes era -80
    data: { title: 'PROYECTOS' },
  },
  {
    id: 'contacto',
    type: 'holdNode', 
    position: { x: 250, y: 150 }, // Antes era 0
    data: { label: '3', title: 'CONTACTO', projectId: 'contact' },
  }
];

// Solo conectamos el Sobre Mi con el Slider por ahora, para guiar el ojo
export const initialEdges: Edge[] = [
  { id: 'edge-1', source: 'sobre-mi', target: 'proyectos-slider', type: 'default' },
  { id: 'edge-2', source: 'proyectos-slider', target: 'contacto', type: 'default' },
];

// El pasillo horizontal de proyectos (desplazado bien a la derecha)
export const projectNodes: Node[] = [
  {
    id: 'proj-tubit',
    type: 'hitCircle',
    position: { x: 700, y: 0 },
    data: { 
      initial: 'TB', // Reemplaza al número
      title: 'tubit.pc', 
      projectId: 'tubit',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400&auto=format&fit=crop' 
    },
  },
  {
    id: 'proj-electroviale',
    type: 'hitCircle',
    position: { x: 1000, y: -150 },
    data: { 
      initial: 'EV', 
      title: 'electroviale', 
      projectId: 'electroviale',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400&auto=format&fit=crop'
    },
  },
  {
    id: 'proj-rtek',
    type: 'hitCircle',
    position: { x: 1000, y: 150 },
    data: { 
      initial: 'RT', 
      title: 'rtek.dev', 
      projectId: 'rtek',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&auto=format&fit=crop'
    },
  },
];

// Al de "Sobre Mí" también le podés poner tu foto de perfil


export const projectEdges: Edge[] = [
  { id: 'edge-p1', source: 'proyectos-slider', target: 'proj-tubit', type: 'default' },
  { id: 'edge-p2', source: 'proj-tubit', target: 'proj-electroviale', type: 'default' },
  { id: 'edge-p3', source: 'proj-electroviale', target: 'proj-rtek', type: 'default' },
];