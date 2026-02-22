export default function BottomLog() {
  return (
    <footer className="h-8 bg-slate-900/80 border border-white/10 flex items-center px-4 z-40 rounded-full shadow-lg backdrop-blur-md">
      <p className="font-mono text-[10px] text-slate-500 flex gap-4">
        <span> Inicializando Soft Beat Flow v1.0.0...</span>
        <span className="text-green-500/70">OK</span>
        <span className="animate-pulse">_</span>
      </p>
    </footer>
  );
}