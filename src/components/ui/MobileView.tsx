// src/components/ui/MobileView.tsx
import { MY_PROJECTS, projectsInfo } from '@/data/portfolioData';

export default function MobileView() {
  const about = projectsInfo.about;

  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-950 text-slate-200 font-sans px-6 py-10 space-y-12">
      
      {/* HEADER Y SOBRE MÍ */}
      <header className="space-y-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter drop-shadow-md">German Laste</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="px-2 py-1 bg-pink-400/20 border border-pink-400/50 text-pink-300 text-[10px] font-bold uppercase tracking-widest rounded-sm">Lvl. 99</span>
            <h2 className="text-slate-300 font-bold tracking-widest text-xs uppercase">{about.subtitle}</h2>
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed">
          {about.description}
        </p>

        {/* 🚀 NUEVO: AVISO DE EXPERIENCIA DE ESCRITORIO */}
        <div className="bg-pink-500/10 border border-pink-500/30 rounded-xl p-4 flex items-start gap-3 shadow-lg">
          <span className="text-lg leading-none mt-0.5">✨</span>
          <div>
            <h3 className="text-pink-400 font-bold text-xs uppercase tracking-widest mb-1">
              Experiencia Inmersiva
            </h3>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Estás viendo la versión optimizada. Visita este portfolio desde una computadora para acceder al <strong>mapa interactivo con físicas y sonido</strong>.
            </p>
          </div>
        </div>

        {/* ACCIONES MÓVILES */}
        <div className="flex flex-col gap-3">
          <div className="flex gap-3">
            <a href="https://github.com/GermanLaste" target="_blank" rel="noreferrer" className="flex-1 bg-slate-900 border border-slate-800 text-center py-3 rounded-xl text-slate-300 font-bold text-xs uppercase tracking-wider active:bg-slate-800">
              GitHub
            </a>
            <a href="https://linkedin.com/in/german-laste/" target="_blank" rel="noreferrer" className="flex-1 bg-slate-900 border border-slate-800 text-center py-3 rounded-xl text-[#A7FFEB] font-bold text-xs uppercase tracking-wider active:bg-slate-800">
              LinkedIn
            </a>
          </div>
          <a href="/cv.pdf" download className="w-full bg-pink-500 text-white text-center py-3.5 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg active:scale-95 transition-transform">
            Descargar CV ↓
          </a>
        </div>
      </header>

      <div className="w-full h-px bg-slate-800/50" />

      {/* LISTA DE PROYECTOS */}
      <section>
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse"></span>
          Proyectos Destacados
        </h3>

        <div className="space-y-6">
          {MY_PROJECTS.map((proj) => (
            <article 
              key={proj.id} 
              className="bg-slate-900/50 border rounded-2xl p-5 shadow-lg relative overflow-hidden"
              style={{ borderColor: `${proj.color}30` }}
            >
              <div 
                className="absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-10 blur-xl pointer-events-none"
                style={{ backgroundColor: proj.color }}
              />

              <span className="text-[9px] font-black uppercase tracking-widest mb-1 block" style={{ color: proj.color }}>
                {proj.subtitle}
              </span>
              <h4 className="text-2xl font-black text-white italic tracking-tighter mb-2">
                {proj.title}
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                {proj.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {proj.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-black/40 border border-white/5 text-slate-300 text-[10px] font-bold rounded-md">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                {proj.link && (
                  <a href={proj.link} target="_blank" rel="noreferrer" className="flex-1 text-center py-2.5 bg-slate-950 rounded-lg text-white font-bold text-xs uppercase tracking-widest border border-white/5 active:bg-white/10 transition-colors">
                    Visitar
                  </a>
                )}
                {proj.github && (
                  <a href={proj.github} target="_blank" rel="noreferrer" className="px-4 py-2.5 bg-transparent border rounded-lg flex items-center justify-center active:bg-white/5 transition-colors" style={{ borderColor: `${proj.color}40`, color: proj.color }}>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      
      <footer className="pt-8 pb-4 text-center">
        <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">
          German Laste © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}