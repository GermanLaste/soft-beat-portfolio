import { featured, moreProjects } from "./portfolioData";

export const projects = [
  {
    project: featured.find(p => p.id === "tubit")!,
    year: 2026,
    es: {
      title: "Sistema de gestión de reparaciones",
      details: [
        "Desarrollé el panel del taller con React y una API en Node.js y Astro. Con PostgreSQL evité que un reintento de carga duplicara una orden de reparación.",
        "Separé las órdenes activas del historial paginado. En una prueba con 10.000 órdenes ficticias y 20 activas, la respuesta inicial ocupó 5.495 bytes de JSON sin comprimir.",
      ],
    },
    en: {
      title: "Repair shop management system",
      details: [
        "Built a React dashboard and a Node.js API with Astro. Implemented idempotent writes in PostgreSQL to prevent duplicate repair orders when a technician retries a request.",
        "Loaded active orders separately from the paginated history. In a test with 10,000 simulated orders, 20 of them active, the initial JSON response was 5,495 bytes before compression.",
      ],
    },
  },
  {
    project: featured.find(p => p.id === "hilvan")!,
    year: 2026,
    es: {
      title: "Editor de moldería de código abierto",
      details: [
        "Programé un editor en JavaScript y SVG con 124 moldes base e importación de archivos DXF. Implementé el cálculo de curvas para ajustar una manga y su puño sin perder la proporción entre las piezas.",
      ],
    },
    en: {
      title: "Open-source sewing pattern editor",
      details: [
        "Built a JavaScript and SVG editor with 124 base patterns and DXF import. Implemented curve calculations that resize a sleeve and its cuff while preserving their original seam length ratio.",
      ],
    },
  },
  {
    project: featured.find(p => p.id === "web-synth")!,
    year: 2026,
    es: {
      title: "Sintetizador polifónico",
      details: [
        "Implementé un motor de audio con TypeScript y Web Audio API. Integré en React los controles de filtros, la visualización de la onda en tiempo real y la importación de ajustes en JSON.",
      ],
    },
    en: {
      title: "Polyphonic synthesizer",
      details: [
        "Implemented a TypeScript audio engine with the Web Audio API. Built React controls for filters, real-time waveform visualization and importing presets from JSON.",
      ],
    },
  },
  {
    project: moreProjects.find(p => p.repo === "YomiPrice")!,
    year: 2026,
    es: {
      title: "Comparador de precios de manga",
      details: [
        "Conecté Next.js con la API GraphQL de AniList y Supabase para buscar títulos y comparar precios por edición y tienda.",
      ],
    },
    en: {
      title: "Manga price comparison",
      details: [
        "Integrated Next.js with the AniList GraphQL API and Supabase to search for manga and compare prices by edition and store.",
      ],
    },
  },
  {
    project: featured.find(p => p.id === "anime-tier-list")!,
    year: 2025,
    es: {
      title: "Rankings de series",
      details: [
        "Integré la API REST de Jikan en React y usé dnd kit para ordenar portadas. Implementé guardado local y publicación de listas con Supabase.",
      ],
    },
    en: {
      title: "Anime ranking app",
      details: [
        "Integrated the Jikan REST API with React and used dnd kit to reorder covers. Added local persistence and list publishing with Supabase.",
      ],
    },
  },
];

export const resume = {
  es: {
    role: "Desarrollador de aplicaciones | Full Stack Developer",
    summary: "Desarrollador full stack con experiencia práctica en armado y reparación de PC. Desarrollo aplicaciones con React, TypeScript, Node.js y PostgreSQL. En TuBit llevé al navegador la recepción, el diagnóstico y la entrega de equipos.",
    summaryLabel: "Perfil profesional",
    educationLabel: "Formación",
    education: [
      "Estudios en Sistemas, Universidad Nacional de General Sarmiento (UNGS).",
      "Curso de Armado y Reparación de PC, Centro Municipal Santiago Rainero.",
    ],
    languageLabel: "Idiomas",
    languages: "Español nativo. Inglés técnico avanzado para lectura de documentación.",
    skills: "Habilidades técnicas",
    tools: "Pruebas y herramientas",
    projects: "Proyectos de desarrollo",
    back: "Volver al portfolio",
    download: "Descargar PDF",
    pdf: "German-Laste-Desarrollo.pdf",
  },
  en: {
    role: "Full Stack Developer",
    summary: "Full stack developer with a background in PC assembly and repair. I build web applications with React, TypeScript, Node.js and PostgreSQL. For TuBit, I built a system to track devices from intake through diagnosis and pickup.",
    summaryLabel: "Professional summary",
    educationLabel: "Education",
    education: [
      "Coursework in Information Systems, Universidad Nacional de General Sarmiento (UNGS).",
      "PC Assembly and Repair course, Centro Municipal Santiago Rainero.",
    ],
    languageLabel: "Languages",
    languages: "Native Spanish. Advanced reading comprehension of technical documentation in English.",
    skills: "Technical skills",
    tools: "Testing and tools",
    projects: "Software projects",
    back: "Back to portfolio",
    download: "Download PDF",
    pdf: "German-Laste-Full-Stack.pdf",
  },
};

export const support = {
  es: {
    role: "Técnico de soporte IT",
    pdf: "German-Laste-Soporte-IT.pdf",
    summary: "Técnico de armado y reparación de PC. Diagnostico fallas de hardware y Windows, realizo mantenimiento preventivo y doy soporte remoto. También desarrollé TuBit para documentar la recepción, las pruebas y la entrega de equipos.",
    heading: "Experiencia práctica",
    areas: [
      ["Armado y reparación de PC", "Compruebo la compatibilidad de los componentes, ensamblo equipos de oficina y gaming, organizo el cableado y realizo limpieza interna y mantenimiento térmico."],
      ["Diagnóstico de hardware", "Pruebo la memoria RAM, los discos y la estabilidad del equipo. Reviso temperaturas y voltajes de la fuente para identificar el origen de las fallas."],
      ["Soporte de Windows y copias de seguridad", "Diagnostico errores de pantalla azul, instalo Windows y controladores, elimino malware y realizo copias de seguridad y clonación de discos."],
      ["Conectividad y asistencia remota", "Configuro routers y redes Wi-Fi, armo cables con conectores RJ45 y diagnostico problemas de conexión. Uso TeamViewer y AnyDesk para asistir a distancia."],
    ],
    tools: [
      ["Diagnóstico", "MemTest86, OCCT, CrystalDiskInfo, Hiren’s BootCD PE"],
      ["Instalación y mantenimiento", "Rufus, Ventoy, Display Driver Uninstaller (DDU), actualización de BIOS"],
      ["Soporte remoto", "TeamViewer, AnyDesk"],
    ],
    projectHeading: "Proyecto de soporte técnico",
    project: "TuBit Técnico · Gestión de órdenes de reparación",
    description: "Diseñé un formulario que registra la falla, los accesorios y los archivos que el cliente necesita conservar. Cada orden reúne el diagnóstico y las pruebas en un informe de entrega. Si se pierde la conexión al guardar, el técnico puede reintentar sin duplicar la orden.",
  },
  en: {
    role: "IT Support Technician",
    pdf: "German-Laste-IT-Support.pdf",
    summary: "PC assembly and repair technician with hands-on experience troubleshooting hardware and Windows, maintaining computers and providing remote support. I also built TuBit to track devices from intake through diagnosis and pickup.",
    heading: "Hands-on experience",
    areas: [
      ["PC assembly and repair", "Check component compatibility, assemble office and gaming PCs, route cables, clean internal components and maintain cooling systems."],
      ["Hardware diagnostics", "Test RAM, storage drives and system stability. Check operating temperatures and power supply voltages to isolate hardware faults."],
      ["Windows support and backups", "Troubleshoot blue screen errors, perform clean Windows installations, install drivers, remove malware, back up files and clone disks."],
      ["Networking and remote assistance", "Configure routers and Wi-Fi networks, terminate Ethernet cables with RJ45 connectors and troubleshoot connectivity. Provide remote assistance using TeamViewer and AnyDesk."],
    ],
    tools: [
      ["Diagnostics", "MemTest86, OCCT, CrystalDiskInfo, Hiren’s BootCD PE"],
      ["Installation and maintenance", "Rufus, Ventoy, Display Driver Uninstaller (DDU), BIOS updates"],
      ["Remote support", "TeamViewer, AnyDesk"],
    ],
    projectHeading: "IT support project",
    project: "TuBit Técnico · Repair order management",
    description: "Built an intake form to record symptoms, accessories and files to preserve. Each work order includes a diagnosis and a report of tests performed. Technicians can safely retry a submission after a connection drop without creating a duplicate order.",
  },
};
