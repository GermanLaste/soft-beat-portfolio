import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

// Base de datos de proyectos (exportada por si la necesitas para la Preview flotante)
export const projectsData: Record<string, any> = {
  about: {
    title: "Sobre Mí",
    subtitle: "Desarrollador React & Node.js",
    description: "Soy un desarrollador apasionado por crear interfaces inmersivas y sistemas eficientes. Me especializo en ecosistemas JavaScript/TypeScript y disfruto resolviendo problemas complejos de automatización y rendimiento.",
    tags: ["React", "Node.js", "TypeScript", "Astro", "Zustand"],
    link: null,
    color: "#FFD1DC" // Rosa pastel
  },
  tubit: {
    title: "tubit.pc",
    subtitle: "E-Commerce & Gestión Técnica",
    description: "Plataforma integral para mi marca de servicio técnico de PC. Incluye un sistema de gestión de clientes, seguimiento de reparaciones y una interfaz de usuario fluida inspirada en el ritmo y la velocidad.",
    tags: ["React", "Tailwind", "Node.js", "PostgreSQL"],
    link: "https://tubit.pc",
    color: "#F8BBD0" // Rosa oscuro
  },
  electro: { // Asegúrate de que el ID coincida con tu nodo (electro o electroviale)
    title: "electroviale",
    subtitle: "Landing Page Corporativa",
    description: "Sitio web profesional desarrollado para un negocio de servicios eléctricos. Optimizado para SEO, carga ultrarrápida y diseño responsive para captar clientes en dispositivos móviles.",
    tags: ["Astro", "React", "Framer Motion", "Tailwind"],
    link: "#",
    color: "#FFF59D" // Amarillo pastel
  },
  rtek: {
    title: "rtek.development",
    subtitle: "Agencia de Software",
    description: "Plataforma de servicios de desarrollo de software B2B enfocada en automatización de procesos y creación de herramientas digitales a medida para empresas.",
    tags: ["Next.js", "TypeScript", "Prisma", "AWS"],
    link: "#",
    color: "#A7FFEB" // Menta fuerte
  },
  contact: {
    title: "Contacto",
    subtitle: "¿Hablamos?",
    description: "Actualmente estoy disponible para nuevos desafíos, proyectos freelance o posiciones a tiempo completo. ¡Conectemos!",
    tags: ["german.laste@email.com", "LinkedIn", "GitHub"],
    link: "mailto:tu-email@gmail.com",
    color: "#E0F2F1" // Menta pastel
  }
};

// Variantes tipadas estrictamente para que TypeScript no tire error
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  // Quitamos el blur() por si tu versión de framer-motion era la que se quejaba de eso
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { type: "spring", stiffness: 300, damping: 20 } 
  }
};

export default function ProjectModal() {
  const activeProject = usePortfolioStore((state) => state.activeProject);
  const setActiveProject = usePortfolioStore((state) => state.setActiveProject);

  const data = activeProject ? projectsData[activeProject] : null;

  return (
    <AnimatePresence>
      {activeProject && data && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8">
          
          {/* OVERLAY: Fondo oscuro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setActiveProject(null)}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm cursor-crosshair"
          />

          {/* CONTENEDOR PRINCIPAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.2 } }}
            transition={{ type: "spring", bounce: 0.4, duration: 0.7 }}
            className="relative w-full max-w-3xl rounded-3xl z-10 perspective-[1000px]"
          >
            {/* Tarjeta Glassmorphism */}
            <div 
              className="relative bg-slate-900/80 backdrop-blur-2xl border-2 rounded-3xl shadow-2xl overflow-visible p-8 md:p-12"
              style={{ 
                borderColor: `${data.color}40`,
                boxShadow: `0 20px 50px rgba(0,0,0,0.5), inset 0 0 40px ${data.color}15` 
              }}
            >
              
              {/* ORBE DE LUZ DE FONDO (Glow) */}
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.15 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
                style={{ backgroundColor: data.color, filter: "blur(80px)" }}
              />

              {/* BOTÓN DE CIERRE TIPO "HIT CIRCLE" */}
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveProject(null)}
                className="absolute -top-4 -right-4 md:-top-6 md:-right-6 w-14 h-14 rounded-full border-[3px] bg-slate-900 flex items-center justify-center text-xl font-black z-50 cursor-pointer shadow-lg transition-colors hover:text-white"
                style={{ 
                  borderColor: data.color, 
                  color: data.color,
                  boxShadow: `0 0 20px ${data.color}50`
                }}
              >
                ✕
              </motion.button>

              {/* CONTENIDO ANIMADO EN CASCADA */}
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10"
              >
                <motion.div variants={itemVariants} className="mb-6 flex flex-col items-start gap-2">
                  <span 
                    className="inline-block px-4 py-1.5 bg-black/40 border text-[10px] font-black tracking-[0.2em] uppercase rounded-full backdrop-blur-md"
                    style={{ borderColor: `${data.color}50`, color: data.color }}
                  >
                    {data.subtitle}
                  </span>
                  <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter italic drop-shadow-md">
                    {data.title}
                  </h2>
                </motion.div>

                <motion.p variants={itemVariants} className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-2xl">
                  {data.description}
                </motion.p>

                <motion.div variants={itemVariants} className="mb-10">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: data.color }}></span>
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {data.tags.map((tag: string, i: number) => (
                      <motion.span 
                        key={i} 
                        whileHover={{ y: -3, scale: 1.05 }}
                        className="px-4 py-2 bg-slate-950/50 border text-slate-200 text-sm font-bold tracking-wide rounded-lg cursor-default shadow-sm transition-colors hover:bg-white/5"
                        style={{ borderColor: `${data.color}30` }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* BOTÓN CTA REACTIVO */}
                {data.link && (
                  <motion.div variants={itemVariants}>
                    <motion.a 
                      href={data.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-slate-950 font-black text-white rounded-xl overflow-hidden shadow-xl"
                    >
                      {/* Fondo de color que se desliza al hacer hover */}
                      <span 
                        className="absolute inset-0 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out"
                        style={{ backgroundColor: data.color }}
                      ></span>
                      
                      <span className="relative z-10 tracking-widest uppercase text-sm group-hover:text-slate-950 transition-colors duration-300">
                        Iniciar Proyecto
                      </span>
                      <span className="relative z-10 text-xl group-hover:text-slate-950 transition-colors duration-300">
                        »
                      </span>
                    </motion.a>
                  </motion.div>
                )}
              </motion.div>

            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}