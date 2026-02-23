// src/data/portfolioData.ts
import type { Node, Edge } from 'reactflow';

// --- NODOS INICIALES ---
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
      subtitle: 'Especialista en Automatización & Desarrollo Web' 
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

// --- NODOS REVELADOS (Proyectos - Reorganizados para evitar solapamiento) ---
export const projectNodes: Node[] = [
  {
    id: 'proj-tubit',
    type: 'hitCircle',
    position: { x: 750, y: 80 }, // Arriba, primer nivel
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
    position: { x: 750, y: 520 }, // Abajo, primer nivel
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
    position: { x: 1200, y: 150 }, // Arriba a la derecha, segundo nivel
    data: { 
      label: 'Rtek Dev', 
      projectId: 'rtek', 
      size: 260, 
      color: '#A7FFEB',
      subtitle: 'Agencia de Software' 
    }, 
    zIndex: 100
  },
  {
    id: 'proj-anime',
    type: 'hitCircle',
    position: { x: 1200, y: 580 }, // Abajo a la derecha, segundo nivel (Mucho espacio ahora)
    data: { 
      label: 'AnimeTierList', 
      projectId: 'anime', 
      size: 230, 
      color: '#B39DDB', 
      subtitle: 'App Drag & Drop' 
    }, 
    zIndex: 100
  }
];

// --- CONEXIONES (Generando un patrón de expansión fluido) ---
export const projectEdges: Edge[] = [
  { id: 'edge-p1', source: 'proyectos-slider', target: 'proj-tubit', animated: true, style: { stroke: '#F8BBD0', strokeWidth: 4 } },
  { id: 'edge-p2', source: 'proyectos-slider', target: 'proj-electro', animated: true, style: { stroke: '#FFF59D', strokeWidth: 4 } },
  { id: 'edge-p3', source: 'proj-tubit', target: 'proj-rtek', animated: true, style: { stroke: '#A7FFEB', strokeWidth: 4 } },
  // Conectamos Electro con Anime
  { id: 'edge-p4', source: 'proj-electro', target: 'proj-anime', animated: true, style: { stroke: '#B39DDB', strokeWidth: 4 } },
  // Conectamos Rtek con Anime para cerrar la red visualmente
  { id: 'edge-p5', source: 'proj-rtek', target: 'proj-anime', animated: true, style: { stroke: '#B39DDB', strokeWidth: 4 } },
];

// --- BASE DE DATOS DEL MODAL ---
export const projectsInfo: Record<string, any> = {
  about: { 
    title: "Sobre Mí", 
    subtitle: "Especialista en Automatización & Desarrollo Web", 
    description: "Soy un desarrollador apasionado por crear interfaces inmersivas y sistemas eficientes. Me especializo en ecosistemas JavaScript/TypeScript y disfruto resolviendo problemas complejos de automatización y rendimiento.",
    tags: ["React", "Node.js", "Python", "Automatización"], 
    link: null,
    color: "#FFD1DC" 
  },
  tubit: { 
    title: "tubit.pc", 
    subtitle: "E-Commerce", 
    color: "#F8BBD0", 
    tags: ["React", "Tailwind", "Node.js"],
    link: null // O tu link si lo tienes
  },
  electro: { 
    title: "ElectroViale", 
    subtitle: "Landing Page", 
    color: "#FFF59D", 
    tags: ["Astro", "Framer Motion"],
    link: "https://electroviale.com" // Ejemplo
  },
  rtek: { 
    title: "Rtek Dev", 
    subtitle: "Agencia de Software", 
    color: "#A7FFEB", 
    tags: ["Next.js", "Prisma"],
    link: null
  },
  anime: { 
    title: "AnimeTierList", 
    subtitle: "Aplicación Interactiva DND", 
    description: "Plataforma Full-Stack para crear, guardar y compartir Tier Lists. Implementa un sistema de drag-and-drop súper fluido usando @dnd-kit y almacenamiento de datos persistente en Supabase.",
    color: "#B39DDB", 
    tags: ["React", "Supabase", "Tailwind CSS", "DND-Kit"],
    // ¡AQUÍ ESTÁ EL ENLACE AL MODAL!
    link: "https://github.com/GermanLaste/AnimeTierList",
    github: "https://github.com/GermanLaste/AnimeTierList"
  },
  contact: { 
    title: "Contacto", 
    subtitle: "¿Hablamos?", 
    color: "#E0F2F1", 
    tags: ["Email", "LinkedIn"],
    link: null
  }
};