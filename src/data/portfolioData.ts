import type { Node, Edge } from 'reactflow';

// Las 3 opciones principales centradas al inicio
export const initialNodes: Node[] = [
  {
    id: 'sobre-mi',
    type: 'hitCircle',
    position: { x: 0, y: -150 },
    data: { label: '1', title: 'SOBRE MÍ', projectId: 'about' },
  },
  {
    id: 'proyectos-slider',
    type: 'sliderNode',
    position: { x: -80, y: 0 }, // En el medio
    data: { title: 'PROYECTOS' },
  },
  {
    id: 'contacto',
    type: 'hitCircle', // Luego lo cambiaremos al nodo de mantener presionado
    position: { x: 0, y: 150 },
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
    position: { x: 450, y: 0 }, 
    data: { label: '2', title: 'tubit.pc', projectId: 'tubit' },
  },
  {
    id: 'proj-electroviale',
    type: 'hitCircle',
    position: { x: 750, y: 0 }, 
    data: { label: '3', title: 'electroviale', projectId: 'electroviale' },
  },
  {
    id: 'proj-rtek',
    type: 'hitCircle',
    position: { x: 1050, y: 0 }, 
    data: { label: '4', title: 'rtek.development', projectId: 'rtek' },
  }
];

export const projectEdges: Edge[] = [
  { id: 'edge-p1', source: 'proyectos-slider', target: 'proj-tubit', type: 'default' },
  { id: 'edge-p2', source: 'proj-tubit', target: 'proj-electroviale', type: 'default' },
  { id: 'edge-p3', source: 'proj-electroviale', target: 'proj-rtek', type: 'default' },
];