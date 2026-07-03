export default function BackgroundDecor() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05050f]"
    >
      <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-indigo-600/40 blur-[100px] animate-blob" />
      <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-cyan-500/30 blur-[110px] animate-blob [animation-delay:2s]" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-[100px] animate-blob [animation-delay:4s]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] bg-[size:32px_32px]" />
    </div>
  );
}
