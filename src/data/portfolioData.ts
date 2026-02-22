import type { Node, Edge } from 'reactflow';

// Las 3 opciones principales centradas al inicio
export const initialNodes: Node[] = [
  {
    id: 'sobre-mi',
    type: 'hitCircle',
    position: { x: 250, y: -150 }, // Antes era 0
    data: { label: '1', title: 'SOBRE MÍ', projectId: 'about' },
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
    data: { label: '2', title: 'tubit.pc', projectId: 'tubit' },
  },
  {
    id: 'proj-electroviale',
    type: 'hitCircle',
    position: { x: 1000, y: 0 }, 
    data: { label: '3', title: 'electroviale', projectId: 'electroviale' },
  },
  {
    id: 'proj-rtek',
    type: 'hitCircle',
    position: { x: 1300, y: 0 }, 
    data: { label: '4', title: 'rtek.development', projectId: 'rtek' },
  }
];

export const projectEdges: Edge[] = [
  { id: 'edge-p1', source: 'proyectos-slider', target: 'proj-tubit', type: 'default' },
  { id: 'edge-p2', source: 'proj-tubit', target: 'proj-electroviale', type: 'default' },
  { id: 'edge-p3', source: 'proj-electroviale', target: 'proj-rtek', type: 'default' },
];