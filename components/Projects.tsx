const projects = [
  {
    featured: true,
    tag: "Planta industrial",
    title: "Planta Automotriz Puebla — Red hidráulica general",
    desc: "Diseño e instalación de la red completa de distribución de agua fría, caliente y sistemas contra incendio para planta de ensamblaje automotriz de 28,000 m². Ejecución en 14 semanas sin afectar producción.",
    stats: [
      { value: "28K", label: "m² cubiertos" },
      { value: "3.2km", label: "tuberías instaladas" },
      { value: "14", label: "semanas" },
    ],
  },
  {
    featured: false,
    tag: "Infraestructura",
    title: "Red de drenaje — Parque industrial",
    desc: "Proyecto de drenaje pluvial y sanitario para parque industrial de 12 empresas en zona norte de Puebla. Incluye planta de tratamiento de aguas residuales.",
    stats: [
      { value: "1.8km", label: "colectores" },
      { value: "12", label: "empresas atendidas" },
    ],
  },
  {
    featured: false,
    tag: "Construcción comercial",
    title: "Torre corporativa — Sistema completo",
    desc: "Instalación hidráulica y sanitaria para edificio corporativo de 22 niveles. Sistema de bombeo, cisterna, red contra incendio y plomería general.",
    stats: [
      { value: "22", label: "niveles" },
      { value: "96", label: "equipos instalados" },
    ],
  },
];

function ProjectDiagram() {
  return (
    <div className="w-full h-full flex items-center justify-center" style={{ background: "#1C2333" }}>
      <svg viewBox="0 0 300 200" width="100%" opacity={0.5}>
        <rect x="20" y="80" width="260" height="3" fill="#2563EB"/>
        <rect x="20" y="120" width="180" height="3" fill="#64748B"/>
        <rect x="100" y="80" width="3" height="60" fill="#2563EB"/>
        <rect x="150" y="60" width="3" height="63" fill="#64748B"/>
        <rect x="200" y="80" width="3" height="40" fill="#2563EB"/>
        <circle cx="100" cy="80" r="5" fill="#2563EB"/>
        <circle cx="150" cy="60" r="5" fill="#64748B"/>
        <circle cx="200" cy="80" r="5" fill="#2563EB"/>
        <rect x="80" y="140" width="40" height="30" rx="2" fill="none" stroke="#2563EB" strokeWidth="1.5"/>
        <rect x="140" y="150" width="40" height="20" rx="2" fill="none" stroke="#64748B" strokeWidth="1"/>
        <line x1="20" y1="60" x2="20" y2="80" stroke="#2563EB" strokeWidth="3"/>
        <line x1="280" y1="80" x2="280" y2="100" stroke="#2563EB" strokeWidth="3"/>
      </svg>
    </div>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="proyectos" className="px-16 py-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="block w-6 h-0.5 bg-blue" />
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-blue">Portafolio</span>
      </div>
      <h2 className="font-barlow text-[clamp(2.2rem,4vw,3.2rem)] font-bold uppercase tracking-tight leading-tight mb-14">
        Proyectos destacados
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.07)" }}>

        {/* Featured — full width */}
        <div className="col-span-2 bg-black grid grid-cols-2 gap-10 p-10 items-center">
          <div>
            <span
              className="inline-block text-[0.7rem] font-semibold uppercase tracking-widest text-blue mb-4 px-3 py-1"
              style={{ border: "1px solid rgba(37,99,235,0.3)" }}
            >
              {featured.tag}
            </span>
            <h3 className="font-barlow text-2xl font-bold uppercase tracking-wide mb-3 text-light">
              {featured.title}
            </h3>
            <p className="text-[0.85rem] text-gray leading-relaxed">{featured.desc}</p>
            <div className="flex gap-8 mt-6">
              {featured.stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="font-barlow text-2xl font-bold text-blue leading-none">{s.value}</span>
                  <span className="text-[0.7rem] uppercase tracking-wider text-gray">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="aspect-video">
            <ProjectDiagram />
          </div>
        </div>

        {/* Regular cards */}
        {rest.map((p) => (
          <div key={p.title} className="bg-black p-10">
            <span
              className="inline-block text-[0.7rem] font-semibold uppercase tracking-widest text-blue mb-4 px-3 py-1"
              style={{ border: "1px solid rgba(37,99,235,0.3)" }}
            >
              {p.tag}
            </span>
            <h3 className="font-barlow text-xl font-bold uppercase tracking-wide mb-3 text-light">
              {p.title}
            </h3>
            <p className="text-[0.85rem] text-gray leading-relaxed">{p.desc}</p>
            <div className="flex gap-8 mt-6">
              {p.stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="font-barlow text-2xl font-bold text-blue leading-none">{s.value}</span>
                  <span className="text-[0.7rem] uppercase tracking-wider text-gray">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
