// Contenido del portfolio. Los cambios se reflejan en las tarjetas y las fichas.
export const profile = {
  name: "German Laste",
  role: "Full Stack Developer",
  email: "german.laste777@gmail.com",
  github: "https://github.com/GermanLaste",
  linkedin: "https://www.linkedin.com/in/german-laste/",
  city: "Buenos Aires, AR",
  timeZone: "America/Argentina/Buenos_Aires",
  intro: "Con mis apps podés trazar un molde desde una foto o convertir tu teclado en un sintetizador.",
  about: [
    "Soy German, desarrollador full stack. Me gusta mirar cómo trabaja alguien y encontrar el paso que le cuesta tiempo o le genera dudas.",
    "Cuando alguien deja una notebook en el taller, ¿cómo recordás si trajo el cargador o qué archivos quiere conservar? En TuBit, esos detalles quedan anotados en la orden desde el primer minuto.",
    "Trabajo con JavaScript y TypeScript, desde la interfaz en React hasta la lógica del servidor y los datos en PostgreSQL. También me gusta experimentar con el sonido y los gráficos en el navegador.",
  ],
  contact: "Si tenés un proyecto en mente o querés sumarme a tu equipo, escribime.",
  description: "Portfolio de German Laste. Conocé Hilván, TuBit y Web Synth, y tocá un sintetizador desde el navegador.",
};

export const featured = [
  {
    id: "hilvan",
    name: "Hilván",
    art: "sewing",
    stack: ["JavaScript", "SVG", "DXF"],
    summary: "Un editor de moldería para trazar piezas, ajustar curvas y comparar costuras antes de cortar la tela.",
    repo: "Hilvan-Open",
    live: { text: "Abrir Hilván", url: "https://hilvan-open.vercel.app/app/" },
    intro: "Podés empezar con una foto, abrir un archivo DXF o elegir una base. El editor funciona en el navegador y permite trabajar sin cuenta.",
    heading: "¿Qué pasa con el puño si ensanchás la manga?",
    before: "Hilván",
    link: { text: "recalcula el puño", path: "fuente/ajuste-costuras.js#L253-L321" },
    after: "para mantener la proporción entre las piezas. Si el ajuste deforma el contorno, te avisa antes de aplicarlo.",
  },
  {
    id: "tubit",
    name: "TuBit Técnico",
    art: "pc",
    stack: ["Astro", "React", "Supabase"],
    summary: "Una orden acompaña a cada equipo desde la consulta por WhatsApp hasta el informe de entrega.",
    repo: "tubit.web",
    live: { text: "Visitar TuBit", url: "https://tubit-tecnico.netlify.app/" },
    intro: "El sitio público ayuda al cliente a preparar la consulta. En la app del taller, el técnico registra el equipo, las pruebas y la entrega bajo un mismo folio.",
    heading: "Una orden, incluso si se corta internet",
    before: "Si el servidor guarda la orden pero el teléfono pierde la respuesta, el técnico puede reintentar.",
    link: { text: "PostgreSQL verifica los datos", path: "supabase/migrations/014_integridad.sql#L85-L122" },
    after: "y devuelve la misma orden si coinciden. Si algo cambió, avisa del conflicto.",
  },
  {
    id: "web-synth",
    name: "Web Synth",
    art: "keys",
    stack: ["React", "TypeScript", "Web Audio"],
    summary: "Un sintetizador polifónico para tocar con el teclado, ver la onda de sonido y guardar tus propios ajustes.",
    repo: "web-synth",
    intro: "Probá esta versión mini del sintetizador.",
    before: "En el proyecto completo, el motor de audio administra varias voces a la vez. Podés visualizar la onda en tiempo real, guardar tus ajustes y volver a cargarlos.",
  },
];

export const moreProjects = [
  {
    name: "YomiPrice",
    repo: "YomiPrice",
    summary: "Comparador de precios de manga por edición y tienda",
    stack: ["Next.js", "Supabase"],
  },
  {
    name: "Anime Tier List",
    repo: "AnimeTierList",
    summary: "Rankings de anime con búsqueda y guardado en la nube",
    stack: ["React", "Jikan API"],
  },
];
