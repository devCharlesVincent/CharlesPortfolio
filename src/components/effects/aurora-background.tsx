export function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-[-10%] h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-accent-purple/25 blur-[120px] animate-float" />
      <div className="absolute right-[-10%] top-[10%] h-[50vh] w-[50vh] rounded-full bg-accent-blue/20 blur-[120px] animate-float [animation-delay:-2s]" />
      <div className="absolute left-[-10%] bottom-[-10%] h-[45vh] w-[45vh] rounded-full bg-accent-cyan/15 blur-[120px] animate-float [animation-delay:-4s]" />
      <div className="grid-bg absolute inset-0" />
    </div>
  );
}
