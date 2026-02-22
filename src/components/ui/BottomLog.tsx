export default function BottomLog() {
  return (
    <footer className="w-full h-8 bg-slate-950 border-t border-white/5 flex items-center px-4 z-40">
      <p className="font-mono text-[10px] text-slate-500 flex gap-4">
        <span> Inicializando Soft Beat Flow v1.0.0...</span>
        <span className="text-green-500/70">OK</span>
        <span className="animate-pulse">_</span>
      </p>
    </footer>
  );
}