// src/data/portfolioData.ts
import type { Node, Edge } from 'reactflow';

// ============================================================================
// 1. LA FÁBRICA DE PROYECTOS (El único lugar que vas a editar a partir de ahora)
// ============================================================================
// ============================================================================
// 1. LA FÁBRICA DE PROYECTOS (El único lugar que vas a editar a partir de ahora)
// ============================================================================
export const MY_PROJECTS = [
  {
    id: 'tubit',
    title: 'Tubit.PC',
    subtitle: 'E-Commerce & Servicios',
    description: 'Plataforma web integral para mi marca de servicio técnico de PC. Arquitectura construida para ser ultrarrápida, SEO-friendly y con una estética limpia.',
    color: '#F8BBD0', // Rosa oscuro
    tags: ['Astro', 'React', 'Tailwind CSS'],
    link: 'https://tubit-web.vercel.app/', // Reemplazar con dominio real si tienes
    github: 'https://github.com/GermanLaste/tubit.web',
    size: 200
  },
  {
    id: 'electro',
    title: 'ElectroViale',
    subtitle: 'Landing Page Corporativa',
    description: 'Sitio web profesional desarrollado para un negocio de servicios eléctricos. Optimizado para captar clientes en dispositivos móviles con animaciones fluidas.',
    color: '#FFF59D', // Amarillo pastel
    tags: ['Astro', 'Tailwind CSS', 'Framer Motion'],
    link: 'https://electroviale.com', // Reemplazar con dominio real si tienes
    github: 'https://github.com/GermanLaste/ElectroViale',
    size: 200
  },
  {
    id: 'anime',
    title: 'AnimeTierList',
    subtitle: 'El sucesor de TierMaker',
    description: 'Aplicación Full-Stack diseñada para superar las limitaciones de TierMaker. Soluciona el tedioso problema de la carga manual de imágenes consumiendo la API de Jikan (MyAnimeList) en tiempo real. Incluye un sistema drag-and-drop fluido y base de datos (Supabase) para guardar y compartir tus Tier Lists.',
    color: '#B39DDB', // Violeta pastel
    tags: ['React', 'Supabase', 'Jikan API', '@dnd-kit'],
    link: 'https://animetierlist.vercel.app/', // Reemplazar con tu dominio real
    github: 'https://github.com/GermanLaste/AnimeTierList',
    size: 230
  },
  {
    id: 'rtek',
    title: 'Rtek Dev',
    subtitle: 'Agencia de Software',
    description: 'Plataforma de servicios B2B enfocada en automatización de procesos y creación de herramientas digitales a medida para empresas. Cuenta con dominio propio adquirido y se encuentra desplegado en la nube.',
    color: '#A7FFEB', // Menta
    tags: ['JavaScript', 'Tailwind CSS'],
    link: 'https://rtek.online/',
    github: 'https://github.com/GermanLaste/rtek-web',
    size: 260
  }
];

// ============================================================================
// 2. GENERADOR AUTOMÁTICO DE NODOS VISUALES (React Flow)
// ============================================================================

export const initialNodes: Node[] = [
  {
    id: 'sobre-mi',
    type: 'hitCircle',
    position: { x: -150, y: 50 }, 
    data: { 
      label: 'Sobre Mí', projectId: 'about', size: 320, color: '#FFD1DC',
      subtitle: 'Especialista en Automatización & Desarrollo Web' 
    },
    zIndex: 100
  },
  {
    id: 'contacto',
    type: 'hitCircle',
    position: { x: -50, y: 500 }, 
    data: { 
      label: 'Contacto', projectId: 'contact', size: 280, color: '#E0F2F1',
      subtitle: '¿Hablamos?'
    }, 
    zIndex: 100
  },
  {
    id: 'proyectos-slider',
    type: 'sliderNode',
    position: { x: 350, y: 300 }, 
    data: { label: 'Proyectos', targetId: `proj-${MY_PROJECTS[0].id}`, color: '#E1BEE7' }, 
    zIndex: 100
  }
];

// 🚀 MAGIA: Calcula posiciones en grilla (Columnas) automáticamente
export const projectNodes: Node[] = MY_PROJECTS.map((proj, index) => {
  const column = Math.floor(index / 2); // 0, 0, 1, 1, 2, 2...
  const row = index % 2; // 0, 1, 0, 1...

  const xPos = 750 + (column * 450); // Cada columna se mueve 450px a la derecha
  const yPos = 80 + (row * 400) + (column * 70); // Desfase vertical en escalera

  return {
    id: `proj-${proj.id}`,
    type: 'hitCircle',
    position: { x: xPos, y: yPos },
    data: { 
      label: proj.title, 
      projectId: proj.id, 
      size: proj.size, 
      color: proj.color,
      subtitle: proj.subtitle 
    }, 
    zIndex: 100
  };
});

export const projectEdges: Edge[] = MY_PROJECTS.map((proj, index) => {
  // Los primeros dos proyectos se conectan a la raíz. Los demás se conectan a la columna anterior.
  const sourceId = index < 2 ? 'proyectos-slider' : `proj-${MY_PROJECTS[index - 2].id}`;
  const targetId = `proj-${proj.id}`;

  return { 
    // Ahora el ID es único y describe exactamente la conexión (ej: edge-proyectos-slider-to-proj-tubit)
    id: `edge-${sourceId}-to-${targetId}`, 
    source: sourceId, 
    target: targetId, 
    animated: true, 
    style: { stroke: proj.color, strokeWidth: 4 } 
  };
});

// ============================================================================
// 3. BASE DE DATOS DEL MODAL Y PREVIEW (Generada dinámicamente)
// ============================================================================

// Nodos estáticos
const staticInfo = {
  about: { 
    title: "Sobre Mí", 
    subtitle: "Especialista en Automatización & Desarrollo Web", 
    description: "Soy un desarrollador apasionado por crear interfaces inmersivas y sistemas eficientes. Me especializo en ecosistemas JavaScript/TypeScript y disfruto resolviendo problemas complejos de automatización y rendimiento.",
    tags: ["React", "Node.js", "Python", "Automatización"], 
    color: "#FFD1DC" 
  },
  contact: { 
    title: "Contacto", 
    subtitle: "¿Hablamos?", 
    description: "Actualmente estoy disponible para nuevos desafíos, proyectos freelance o posiciones a tiempo completo. ¡Conectemos a través de LinkedIn o envíame un correo!",
    color: "#E0F2F1", 
    tags: ["german.laste@email.com", "LinkedIn", "GitHub"] // Cambia tu correo si quieres
  }
};

// 🚀 MAGIA: Combina la info estática con el mapeo de tus proyectos
export const projectsInfo: Record<string, any> = {
  ...staticInfo,
  ...MY_PROJECTS.reduce((acc, proj) => {
    acc[proj.id] = proj; // Transforma el array en un objeto indexado por ID
    return acc;
  }, {} as Record<string, any>)
};

export const initialEdges: Edge[] = [];