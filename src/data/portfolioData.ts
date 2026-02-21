import { type Node, type Edge } from 'reactflow';
import type { HitCircleData } from '@/components/canvas/nodes/HitCircle';

export const initialNodes: Node<HitCircleData>[] = [
  {
    id: 'node-tubit',
    type: 'hitCircle',
    position: { x: 0, y: 0 }, // El centro lógico
    data: { label: 'Tubit PC', projectId: 'tubit-pc' },
  },
  {
    id: 'node-electroviale',
    type: 'hitCircle',
    position: { x: -200, y: 150 }, // Abajo a la izquierda
    data: { label: 'ElectroViale', projectId: 'electroviale' },
  },
  {
    id: 'node-rtek',
    type: 'hitCircle',
    position: { x: 200, y: 150 }, // Abajo a la derecha
    data: { label: 'Rtek Dev', projectId: 'rtek-development' },
  }
];

export const initialEdges: Edge[] = [
  { id: 'edge-1', source: 'node-tubit', target: 'node-electroviale', animated: true },
  { id: 'edge-2', source: 'node-tubit', target: 'node-rtek', animated: true },
];
// * PATRÓN DE DISEÑO: Diccionario de Búsqueda O(1)
// Usamos un objeto en lugar de un array para que buscar el proyecto activo 
// sea instantáneo por su clave (ID), sin tener que iterar con un .find()
export const projectsData: Record<string, { title: string; description: string; tags: string[] }> = {
  'tubit-pc': {
    title: 'Tubit PC',
    description: 'Servicio técnico de PC y desarrollo web. Diagnóstico, reparación de hardware, resolución de problemas de software (como bypass de BitLocker o conflictos de drivers) y armado de equipos a medida.',
    tags: ['Hardware', 'Astro', 'React', 'Soporte Técnico']
  },
  'electroviale': {
    title: 'ElectroViale',
    description: 'Desarrollo y diseño de sitio web profesional para un cliente del sector eléctrico. Construido con un enfoque en rendimiento y SEO.',
    tags: ['Desarrollo Web', 'Frontend', 'Vercel']
  },
  'rtek-development': {
    title: 'Rtek Development',
    description: 'Agencia de desarrollo de software. Creación de marca, presencia digital y arquitectura de soluciones tecnológicas, orientando los servicios hacia la automatización de procesos.',
    tags: ['Arquitectura', 'Node.js', 'Automatización', 'n8n']
  }
};