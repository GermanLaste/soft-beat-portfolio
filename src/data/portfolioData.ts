// Contenido del portfolio. Los cambios se reflejan en las tarjetas y las fichas.
export const profile = {
  name: "Germán Laste",
  role: "Desarrollador full stack",
  email: "german.laste777@gmail.com",
  github: "https://github.com/GermanLaste",
  linkedin: "https://www.linkedin.com/in/german-laste/",
  city: "Buenos Aires, AR",
  timeZone: "America/Argentina/Buenos_Aires",
  intro: "Desarrollo aplicaciones web con React, TypeScript, Node.js y PostgreSQL. Con lo que aprendí reparando computadoras, creé TuBit, un sistema para talleres.",
  about: [
    "Cuando recibo una PC que no arranca, una de mis primeras preguntas es qué archivos necesita conservar la persona que la trae.",
    "En TuBit convertí esa pregunta en un campo de la orden. Quien hace el diagnóstico ve qué archivos cuidar junto con la falla y los accesorios, aunque otra persona haya recibido el equipo.",
    "Estudié Sistemas en la Universidad Nacional de General Sarmiento y cursé Armado y Reparación de PC en el Centro Municipal Santiago Rainero.",
    "Hablo español y tengo un nivel avanzado de lectura de documentación técnica en inglés.",
  ],
  contact: "¿Buscás un desarrollador full stack para tu equipo? Escribime y contame sobre el puesto.",
  description: "Germán Laste, desarrollador full stack en Buenos Aires. React, TypeScript, Node.js y PostgreSQL. Proyectos con código, demos y CV en español e inglés.",
};

export const skills = [
  { label: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "Astro", "HTML", "CSS"] },
  { label: "Backend", items: ["Node.js", "SQL", "PostgreSQL", "Supabase", "REST", "GraphQL"] },
  { label: "Pruebas y herramientas", items: ["Playwright", "Git", "GitHub", "Vite", "Vercel", "Netlify"] },
];

export const featured = [
  {
    id: "tubit",
    name: "TuBit Técnico",
    art: "pc",
    action: "Ver caso",
    stack: ["React", "Node.js", "PostgreSQL", "Supabase"],
    summary: "Desarrollé el panel y la API para gestionar reparaciones. Si se corta la conexión al guardar, el técnico puede reintentar sin duplicar la orden.",
    repo: "tubit.web",
    live: { text: "Sitio público", url: "https://tubit-tecnico.netlify.app/" },
    intro: "Cada reparación tiene un número de orden. Si el servidor guarda la orden pero el teléfono pierde la respuesta, la API reconoce el identificador original y devuelve la misma orden.",
    heading: "Cómo limité la carga inicial",
    before: "Separé las órdenes activas del historial paginado. En una",
    link: { text: "prueba con 10.000 órdenes ficticias", path: "tests/volumen.mjs" },
    after: "el panel recibió solo las 20 activas y los totales. La respuesta ocupó 5.495 bytes de JSON sin comprimir.",
  },
  {
    id: "hilvan",
    name: "Hilván",
    art: "sewing",
    action: "Ver caso",
    stack: ["JavaScript", "SVG", "DXF"],
    summary: "Programé un editor de moldería con 124 moldes base. Al cambiar el ancho de una manga, el editor recalcula el puño para mantener la proporción entre las piezas.",
    repo: "Hilvan-Open",
    live: { text: "Probar editor", url: "https://hilvan-open.vercel.app/app/" },
    intro: "Implementé el cálculo de las curvas de costura en JavaScript y la edición de las piezas en SVG. Podés importar un DXF o elegir un molde sin crear una cuenta.",
    heading: "Ajuste de manga y puño",
    before: "Al ampliar un 5 % la boca de la manga, de 220 a 231 mm, el editor",
    link: { text: "recalcula el puño", path: "fuente/ajuste-costuras.js#L253-L321" },
    after: "de 196 a 205,8 mm. Así se conserva la proporción original entre las dos piezas.",
  },
  {
    id: "web-synth",
    name: "Web Synth",
    art: "keys",
    action: "Probar synth",
    stack: ["React", "TypeScript", "Web Audio"],
    summary: "Programé un sintetizador polifónico con un visor de ondas en tiempo real. Probá el mismo acorde con tres timbres.",
    repo: "web-synth",
    intro: "Probá esta versión mini del sintetizador.",
    before: "En el proyecto original, al llegar a ocho notas simultáneas, el motor",
    link: { text: "libera la voz más antigua", path: "src/audio/engine.ts#L108-L121" },
    after: "para que entre la próxima. Esta versión corta te deja probar una octava y ver la onda mientras tocás.",
  },
  {
    id: "anime-tier-list",
    name: "Anime Tier List",
    art: "anime",
    action: "Armar ranking",
    stack: ["React", "dnd kit", "Kitsu API"],
    summary: "Integré el buscador de Kitsu y la exportación del ranking a PNG. En esta demo podés ordenar seis series con el mouse, el teclado o la pantalla táctil.",
    repo: "AnimeTierList",
    intro: "Probá la versión mini. Arrastrá una serie o seleccionala y elegí una fila. El nivel S es el más alto.",
    before: "Cuando cerró la API pública de Jikan, migré la búsqueda a Kitsu y conservé los identificadores de MyAnimeList para evitar duplicados. El",
    link: { text: "guardado local", path: "src/hooks/useTierList.js#L42-L47" },
    after: "permite retomar el ranking después de cerrar la pestaña.",
  },
];

export const moreProjects = [
  {
    name: "YomiPrice",
    repo: "YomiPrice",
    source: "app/(public)/manga/[slug]/page.tsx",
    summary: "Agrupé las ofertas por tomo de manga y las ordené de menor a mayor precio.",
    stack: ["Next.js", "Supabase"],
  },
];
