function IconHydraulic() {
  return (
    <svg className="w-10 h-10 text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12H3a9 9 0 0018 0h-2M12 3v2m0 14v2M5.6 5.6l1.4 1.4m10 10 1.4 1.4M18.4 5.6l-1.4 1.4m-10 10-1.4 1.4"/>
    </svg>
  );
}

function IconDrain() {
  return (
    <svg className="w-10 h-10 text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <path d="M3 9h18M9 21V9"/>
    </svg>
  );
}

function IconSteam() {
  return (
    <svg className="w-10 h-10 text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
    </svg>
  );
}

function IconBlueprint() {
  return (
    <svg className="w-10 h-10 text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  );
}

function IconMaintenance() {
  return (
    <svg className="w-10 h-10 text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/>
    </svg>
  );
}

function IconFire() {
  return (
    <svg className="w-10 h-10 text-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2c0 6-6 8-6 14a6 6 0 0012 0c0-6-6-8-6-14z"/>
      <path d="M12 12c0 3-2 4-2 6a2 2 0 004 0c0-2-2-3-2-6z"/>
    </svg>
  );
}

const services = [
  {
    num: "01",
    title: "Redes hidráulicas",
    desc: "Diseño e instalación de redes de distribución de agua en plantas industriales, fábricas y naves de manufactura. Tuberías de cobre, PVC, CPVC y acero inoxidable.",
    Icon: IconHydraulic,
  },
  {
    num: "02",
    title: "Sistemas de drenaje",
    desc: "Instalación de redes sanitarias y pluviales para proyectos de construcción comercial e infraestructura. Manejo de aguas residuales industriales.",
    Icon: IconDrain,
  },
  {
    num: "03",
    title: "Vapor y fluidos de proceso",
    desc: "Diseño e instalación de sistemas de vapor saturado y sobrecalentado, líneas de condensado, fluidos a alta presión y temperatura en entornos industriales.",
    Icon: IconSteam,
  },
  {
    num: "04",
    title: "Ingeniería y proyectos",
    desc: "Memorias de cálculo, planos isométricos y especificaciones técnicas. Gestión de proyectos llave en mano para todo tipo de instalación hidráulica.",
    Icon: IconBlueprint,
  },
  {
    num: "05",
    title: "Mantenimiento preventivo",
    desc: "Programas de inspección, detección de fugas y mantenimiento periódico para prolongar la vida útil de los sistemas instalados. Servicio de emergencia 24/7.",
    Icon: IconMaintenance,
  },
  {
    num: "06",
    title: "Sistemas contra incendio",
    desc: "Redes de rociadores automáticos, hidrantes y supresión de incendios según normas NFPA para cualquier tipo de instalación industrial o comercial.",
    Icon: IconFire,
  },
];

export default function Services() {
  return (
    <section id="servicios" className="px-16 py-24">
      <div className="flex items-center gap-3 mb-4">
        <span className="block w-6 h-0.5 bg-blue" />
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-blue">
          Lo que hacemos
        </span>
      </div>
      <h2 className="font-barlow text-[clamp(2.2rem,4vw,3.2rem)] font-bold uppercase tracking-tight leading-tight mb-3">
        Servicios industriales
      </h2>
      <p className="text-sm text-muted leading-relaxed max-w-xl mb-14">
        Ofrecemos soluciones integrales en sistemas hidráulicos y sanitarios, desde la etapa de
        ingeniería hasta la puesta en marcha y el mantenimiento continuo.
      </p>

      <div
        className="grid grid-cols-3 gap-px"
        style={{ background: "rgba(255,255,255,0.07)" }}
      >
        {services.map((s) => (
          <div
            key={s.num}
            className="group relative bg-black hover:bg-dark p-10 overflow-hidden transition-colors duration-300"
          >
            <span className="absolute top-0 left-0 right-0 h-0.5 bg-blue scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            <span className="absolute top-6 right-6 font-barlow text-6xl font-extrabold leading-none text-blue/10 select-none">
              {s.num}
            </span>
            <div className="mb-6">
              <s.Icon />
            </div>
            <h3 className="font-barlow text-xl font-bold uppercase tracking-wide mb-3 text-light">
              {s.title}
            </h3>
            <p className="text-sm text-gray leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
