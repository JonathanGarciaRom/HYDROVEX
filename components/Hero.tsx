export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-16 pt-32 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-dark" />
      <div className="hero-grid absolute inset-0 opacity-60" />

      {/* Decorative ring */}
      <div className="absolute right-0 top-0 bottom-0 w-[45%] flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 400 400" width="400" height="400" className="opacity-[0.12]">
          <circle cx="200" cy="200" r="160" stroke="#2563EB" strokeWidth="1" fill="none" strokeDasharray="8 4"/>
          <circle cx="200" cy="200" r="110" stroke="#2563EB" strokeWidth="0.5" fill="none"/>
          <circle cx="200" cy="200" r="60"  stroke="#2563EB" strokeWidth="1.5" fill="none"/>
          <line x1="200" y1="40"  x2="200" y2="360" stroke="#2563EB" strokeWidth=".5"/>
          <line x1="40"  y1="200" x2="360" y2="200" stroke="#2563EB" strokeWidth=".5"/>
          <rect x="175" y="175" width="50" height="50" stroke="#2563EB" strokeWidth="1.5" fill="rgba(37,99,235,0.1)"/>
          <circle cx="200" cy="200" r="8" fill="#2563EB"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-0.5 bg-blue" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-blue">
            Plomería Industrial de Alta Exigencia
          </span>
        </div>

        <h1 className="font-barlow text-[clamp(3.5rem,7vw,6rem)] font-extrabold leading-none uppercase tracking-tight mb-7">
          Sistemas<br />
          <span className="text-blue">Hidráulicos</span>
          <br />que no fallan
        </h1>

        <p className="text-lg font-light leading-relaxed text-muted max-w-lg mb-10">
          Diseño, instalación y mantenimiento de redes hidráulicas y sanitarias
          industriales para proyectos de cualquier escala. Certificados y con
          +18 años en operación.
        </p>

        <div className="flex gap-4 items-center">
          <a
            href="#proyectos"
            className="bg-blue hover:bg-blue-light text-white text-sm font-semibold uppercase tracking-wider px-8 py-3.5 transition-all duration-200 hover:-translate-y-0.5"
          >
            Ver nuestros proyectos
          </a>
          <a
            href="#contacto"
            className="border border-white/20 hover:border-white/50 text-light text-sm font-medium px-8 py-3.5 transition-all duration-200"
          >
            Hablar con un ingeniero
          </a>
        </div>
      </div>
    </section>
  );
}
