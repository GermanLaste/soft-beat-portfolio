import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

// Base de datos local de tus proyectos para el modal
const projectsData: Record<string, any> = {
  about: {
    title: "Sobre Mí",
    subtitle: "Desarrollador React & Node.js",
    description: "Soy un desarrollador apasionado por crear interfaces inmersivas y sistemas eficientes. Me especializo en ecosistemas JavaScript/TypeScript y disfruto resolviendo problemas complejos de automatización y rendimiento.",
    tags: ["React", "Node.js", "TypeScript", "Astro", "Zustand"],
    link: null
  },
  tubit: {
    title: "tubit.pc",
    subtitle: "E-Commerce & Gestión Técnica",
    description: "Plataforma integral para mi marca de servicio técnico de PC. Incluye un sistema de gestión de clientes, seguimiento de reparaciones y una interfaz de usuario fluida inspirada en el ritmo y la velocidad.",
    tags: ["React", "Tailwind", "Node.js", "PostgreSQL"],
    link: "https://tubit.pc"
  },
  electroviale: {
    title: "electroviale",
    subtitle: "Landing Page Corporativa",
    description: "Sitio web profesional desarrollado para un negocio de servicios eléctricos. Optimizado para SEO, carga ultrarrápida y diseño responsive para captar clientes en dispositivos móviles.",
    tags: ["Astro", "React", "Framer Motion", "Tailwind"],
    link: "#"
  },
  rtek: {
    title: "rtek.development",
    subtitle: "Agencia de Software",
    description: "Plataforma de servicios de desarrollo de software B2B enfocada en automatización de procesos y creación de herramientas digitales a medida para empresas.",
    tags: ["Next.js", "TypeScript", "Prisma", "AWS"],
    link: "#"
  },
  contact: {
    title: "Contacto",
    subtitle: "¿Hablamos?",
    description: "Actualmente estoy disponible para nuevos desafíos, proyectos freelance o posiciones a tiempo completo. ¡Conectemos!",
    tags: ["german.laste@email.com", "LinkedIn", "GitHub"],
    link: "mailto:tu-email@gmail.com"
  }
};

export default function ProjectModal() {
  const activeProject = usePortfolioStore((state) => state.activeProject);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);

  const data = activeProject ? projectsData[activeProject] : null;

  return (
    <AnimatePresence>
      {activeProject && data && (
        // EL SECRETO ESTÁ ACÁ: 'absolute' en lugar de 'fixed'
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8">
          
          {/* Fondo oscuro desenfocado que cierra el modal al hacer clic */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm cursor-pointer"
          />

          {/* Tarjeta del Proyecto */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden ring-1 ring-pink-500/30 z-10"
          >
           {/* ENCABEZADO CON IMAGEN DE PORTADA */}
            <div className="h-48 relative overflow-hidden bg-slate-950">
              
              {/* Imagen del proyecto */}
              {data.image ? (
                <img 
                  src={data.image} 
                  alt={data.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-600/20"></div>
              )}

              {/* Degradado para que se funda suavemente con el contenido de abajo */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

              {/* Botón de Cerrar (X) */}
              <button 
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/60 hover:bg-pink-500 text-white rounded-full flex items-center justify-center transition-colors border border-white/20 z-20 backdrop-blur-sm"
              >
                ✕
              </button>
            </div>

            {/* Contenido del Modal */}
            <div className="p-8 -mt-12 relative z-10">
              
              <div className="mb-6">
                <span className="inline-block px-3 py-1 mb-3 bg-pink-500/20 border border-pink-500/50 text-pink-300 text-xs font-bold tracking-widest uppercase rounded-full">
                  {data.subtitle}
                </span>
                <h2 className="text-4xl font-black text-white tracking-tight drop-shadow-md">
                  {data.title}
                </h2>
              </div>

              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                {data.description}
              </p>

              <div className="mb-8">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Tech Stack / Info</h3>
                <div className="flex flex-wrap gap-2">
                  {data.tags.map((tag: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {data.link && (
                <a 
                  href={data.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 bg-pink-500 hover:bg-pink-400 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:shadow-[0_0_30px_rgba(236,72,153,0.6)]"
                >
                  Visitar Proyecto <span className="text-xl">»</span>
                </a>
              )}

            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}