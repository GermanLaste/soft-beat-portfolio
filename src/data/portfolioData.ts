import type { Node, Edge } from 'reactflow';

// --- NODOS INICIALES (Más compactos) ---
export const initialNodes: Node[] = [
  {
    id: 'sobre-mi',
    type: 'hitCircle',
    position: { x: 50, y: 150 }, // Arriba a la izquierda
    data: { label: 'Sobre Mí', projectId: 'about', size: 220, color: '#FFD1DC' }, // Rosa
  },
  {
    id: 'contacto',
    type: 'hitCircle',
    position: { x: 50, y: 450 }, // Abajo a la izquierda
    data: { label: 'Contacto', projectId: 'contact', size: 220, color: '#E0F2F1' }, // Menta
  },
  {
    id: 'proyectos-slider',
    type: 'sliderNode',
    position: { x: 350, y: 300 }, // En el centro, uniendo los dos
    // Le pasamos un color Lavanda para que el slider combine
    data: { label: 'Proyectos', targetId: 'proj-tubit', color: '#E1BEE7' }, 
  }
];

export const initialEdges: Edge[] = [];

// --- NODOS REVELADOS (Más cerca del centro) ---
export const projectNodes: Node[] = [
  {
    id: 'proj-tubit',
    type: 'hitCircle',
    position: { x: 750, y: 150 }, // Cerca del slider
    data: { label: 'Tubit.PC', projectId: 'tubit', size: 180, color: '#F8BBD0' }, // Rosa oscuro pastel
  },
  {
    id: 'proj-electro',
    type: 'hitCircle',
    position: { x: 750, y: 450 },
    data: { label: 'ElectroViale', projectId: 'electro', size: 180, color: '#FFF59D' }, // Amarillo pastel
  },
  {
    id: 'proj-rtek',
    type: 'hitCircle',
    position: { x: 1050, y: 300 }, // Cierra la constelación en punta
    data: { label: 'Rtek Dev', projectId: 'rtek', size: 240, color: '#A7FFEB' }, // Menta fuerte
  }
];

export const projectEdges: Edge[] = [
  { id: 'edge-p1', source: 'proyectos-slider', target: 'proj-tubit', animated: true, style: { stroke: '#F8BBD0', strokeWidth: 4 } },
  { id: 'edge-p2', source: 'proyectos-slider', target: 'proj-electro', animated: true, style: { stroke: '#FFF59D', strokeWidth: 4 } },
  { id: 'edge-p3', source: 'proj-tubit', target: 'proj-rtek', animated: true, style: { stroke: '#A7FFEB', strokeWidth: 4 } },
  { id: 'edge-p4', source: 'proj-electro', target: 'proj-rtek', animated: true, style: { stroke: '#A7FFEB', strokeWidth: 4 } },
];