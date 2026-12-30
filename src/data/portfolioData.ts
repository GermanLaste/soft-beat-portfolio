// Contenido del portfolio. Los cambios se reflejan en las tarjetas y las fichas.
export const profile = {
  name: "Germán Laste",
  role: "Soporte técnico y desarrollo",
  email: "german.laste777@gmail.com",
  github: "https://github.com/GermanLaste",
  linkedin: "https://www.linkedin.com/in/german-laste/",
  city: "Buenos Aires, AR",
  timeZone: "America/Argentina/Buenos_Aires",
  intro: "Armo y reparo PCs. También hice TuBit, una app para seguir cada reparación desde que llega el equipo hasta que se entrega.",
  about: [
    "Si tu notebook no prende, capaz lo que más te preocupa es el trabajo que tenés que entregar mañana y que solo guardaste ahí.",
    "Cuando diseñé el formulario de TuBit, dejé un lugar para anotar qué archivos hay que cuidar. Así, cada vez que el técnico abre la orden, ve ese dato junto a la falla y los accesorios.",
    "Mi formación combina estudios en Sistemas en la Universidad Nacional de General Sarmiento con un curso de armado y reparación de PC en el Centro Municipal Santiago Rainero.",
  ],
  contact: "Si necesitás soporte técnico o estás armando un equipo de desarrollo, escribime.",
  description: "Germán Laste, soporte técnico IT y desarrollo de aplicaciones en Buenos Aires. Reparación de PC, Windows, React, TypeScript y Node.js. Proyectos y CV.",
};

export const skills = [
  { label: "Soporte técnico IT", items: ["Armado y reparación de PC", "Windows", "diagnóstico de hardware", "redes Wi-Fi", "soporte remoto"] },
  { label: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "Astro", "HTML", "CSS"] },
  { label: "Backend", items: ["Node.js", "SQL", "PostgreSQL", "Supabase", "REST", "GraphQL"] },
  { label: "Pruebas y herramientas", items: ["Playwright", "Git", "GitHub", "Vite", "Vercel", "Netlify"] },
];

export const featured = [
  {
    id: "tubit",
    name: "TuBit Técnico",
    art: "pc",
    action: "Ver el circuito del taller",
    stack: ["React", "Node.js", "PostgreSQL", "Supabase"],
    summary: "Armé el sistema de órdenes de un taller de PC. Si se corta la conexión justo al guardar, el técnico puede reintentar sin duplicar la orden.",
    repo: "tubit.web",
    live: { text: "Visitar TuBit", url: "https://tubit-tecnico.netlify.app/" },
    intro: "La consulta llega por WhatsApp. El técnico registra el equipo y el diagnóstico, y entrega un informe con el mismo número de orden.",
    heading: "Qué carga el panel al abrir",
    before: "Dejé las órdenes cerradas en un historial paginado. En la",
    link: { text: "prueba con 10.000 órdenes ficticias", path: "tests/volumen.mjs" },
    after: "había 20 activas. La primera respuesta ocupó 5.495 bytes de JSON sin comprimir.",
  },
  {
    id: "hilvan",
    name: "Hilván",
    art: "sewing",
    action: "Ver el ajuste de una manga",
    stack: ["JavaScript", "SVG", "DXF"],
    summary: "Hice un editor de moldería con 124 bases. Si ensanchás una manga, te muestra cuánto tiene que cambiar el puño para que las dos piezas encajen.",
    repo: "Hilvan-Open",
    live: { text: "Abrir Hilván", url: "https://hilvan-open.vercel.app/app/" },
    intro: "Podés empezar con una foto, abrir un archivo DXF o elegir una base. El editor funciona en el navegador y permite trabajar sin cuenta.",
    heading: "De 220 a 231 milímetros",
    before: "En la captura, la boca de la manga crece un 5 %. El editor",
    link: { text: "recalcula el puño", path: "fuente/ajuste-costuras.js#L253-L321" },
    after: "de 196 a 205,8 mm. Así se conserva la proporción original entre las dos piezas.",
  },
  {
    id: "web-synth",
    name: "Web Synth",
    art: "keys",
    action: "Probar synth",
    stack: ["React", "TypeScript", "Web Audio"],
    summary: "Convertí el teclado de la compu en un sintetizador. Probá el mismo acorde con los tres timbres.",
    repo: "web-synth",
    intro: "Probá esta versión mini del sintetizador.",
    before: "Cuando se alcanza el límite de notas simultáneas, el motor",
    link: { text: "libera la voz más antigua", path: "src/audio/engine.ts#L108-L121" },
    after: "para que entre la próxima. Esta versión corta te deja probar una octava y ver la onda mientras tocás.",
  },
  {
    id: "anime-tier-list",
    name: "Anime Tier List",
    art: "anime",
    action: "Armar ranking",
    stack: ["React", "dnd kit", "Jikan API"],
    summary: "Hice una lista para ordenar series sin buscar las portadas a mano. Acá podés rankear seis y seguir otro día.",
    repo: "AnimeTierList",
    intro: "Probá la versión mini. Arrastrá una serie o seleccionala y elegí una fila. El nivel S es el más alto.",
    before: "En la app original usé Jikan para buscar portadas y Supabase para compartir listas. El",
    link: { text: "guardado local", path: "src/hooks/useTierList.js#L42-L47" },
    after: "permite retomar el ranking después de cerrar la pestaña.",
  },
];

export const moreProjects = [
  {
    name: "YomiPrice",
    repo: "YomiPrice",
    summary: "Comparador de precios de manga por edición y tienda",
    stack: ["Next.js", "Supabase"],
  },
];
