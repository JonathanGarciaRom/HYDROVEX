const steps = [
  {
    num: "01",
    title: "Diagnóstico",
    desc: "Visita técnica al sitio, levantamiento de información y evaluación de las necesidades específicas del proyecto.",
  },
  {
    num: "02",
    title: "Ingeniería",
    desc: "Elaboración de planos, memorias de cálculo y especificación de materiales conforme a normativas aplicables.",
  },
  {
    num: "03",
    title: "Ejecución",
    desc: "Instalación por personal certificado con supervisión continua, seguimiento de avances y control de calidad en campo.",
  },
  {
    num: "04",
    title: "Entrega",
    desc: "Pruebas hidrostáticas, puesta en marcha, capacitación al cliente y entrega de dossier técnico completo.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="px-16 py-24 bg-dark">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="block w-6 h-0.5 bg-blue" />
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-blue">Cómo trabajamos</span>
      </div>
      <h2 className="font-barlow text-[clamp(2.2rem,4vw,3.2rem)] font-bold uppercase tracking-tight leading-tight mb-3">
        Proceso de trabajo
      </h2>
      <p className="text-sm text-muted leading-relaxed max-w-xl mb-14">
        Cada proyecto sigue un método estructurado que garantiza calidad, tiempos y presupuesto
        desde el primer contacto hasta la entrega final.
      </p>

      {/* Steps */}
      <div className="grid grid-cols-4 gap-0 relative">
        {/* Connector line */}
        <div
          className="absolute top-8 left-[12.5%] right-[12.5%] h-px"
          style={{ background: "rgba(37,99,235,0.3)" }}
        />
        {steps.map((s) => (
          <div key={s.num} className="relative px-6 z-10">
            <div
              className="w-16 h-16 flex items-center justify-center mb-6 font-barlow text-xl font-bold text-blue bg-dark"
              style={{ border: "1px solid rgba(37,99,235,0.4)" }}
            >
              {s.num}
            </div>
            <h3 className="font-barlow text-lg font-bold uppercase tracking-wide mb-2 text-light">
              {s.title}
            </h3>
            <p className="text-[0.82rem] text-gray leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
