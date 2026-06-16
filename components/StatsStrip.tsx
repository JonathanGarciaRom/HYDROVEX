"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  value: number | null;
  suffix: string;
  label: string;
  desc: string;
  static?: string;
}

const stats: StatItem[] = [
  { value: 340, suffix: "+", label: "Proyectos completados", desc: "Instalaciones industriales" },
  { value: 18,  suffix: "+", label: "Años de experiencia",  desc: "Desde 2006" },
  { value: 120, suffix: "+", label: "Clientes activos",     desc: "Empresas y corporativos" },
  { value: null, suffix: "", label: "Disponibilidad",       desc: "Respuesta de emergencia", static: "24/7" },
];

function useCounter(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      setCount(Math.round(ease * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [start, target, duration]);

  return count;
}

function Counter({ target, suffix, animate }: { target: number; suffix: string; animate: boolean }) {
  const count = useCounter(target, 1800, animate);
  return (
    <span className="font-barlow text-[2.2rem] font-bold text-light leading-none">
      {count}
      <span className="text-blue">{suffix}</span>
    </span>
  );
}

export default function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimate(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="grid grid-cols-4 border-t border-b"
      style={{ borderColor: "rgba(37,99,235,0.3)", background: "#1C2333" }}
    >
      {stats.map((s, i) => (
        <div
          key={i}
          className="px-8 py-7 flex flex-col gap-1"
          style={{ borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none" }}
        >
          <span className="text-[0.7rem] uppercase tracking-[0.15em] text-gray">
            {s.label}
          </span>
          {s.static ? (
            <span className="font-barlow text-[2.2rem] font-bold text-light leading-none">
              {s.static.split("/")[0]}
              <span className="text-blue">/{s.static.split("/")[1]}</span>
            </span>
          ) : (
            <Counter target={s.value!} suffix={s.suffix} animate={animate} />
          )}
          <span className="text-[0.78rem] text-gray mt-1">{s.desc}</span>
        </div>
      ))}
    </div>
  );
}
