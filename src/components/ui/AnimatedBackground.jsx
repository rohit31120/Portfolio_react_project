export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute -top-24 -left-24 w-72 h-72 md:w-96 md:h-96 rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-24 w-72 h-72 md:w-96 md:h-96 rounded-full bg-secondary/25 blur-3xl animate-blob [animation-delay:4s]" />
      <div className="absolute -bottom-24 left-1/3 w-72 h-72 md:w-96 md:h-96 rounded-full bg-accent/20 blur-3xl animate-blob [animation-delay:8s]" />
      {/* Subtle grid overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}
