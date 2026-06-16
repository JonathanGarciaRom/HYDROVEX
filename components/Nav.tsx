"use client";

import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#servicios", label: "Servicios" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "#proceso",   label: "Proceso" },
    { href: "#contacto",  label: "Contacto" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-16 py-5 nav-blur transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/95"
          : "border-b border-white/5 bg-black/80"
      }`}
    >
      <a href="#" className="font-barlow text-2xl font-extrabold tracking-widest text-light">
        HYDRO<span className="text-blue">VEX</span>
      </a>

      <div className="hidden md:flex gap-10">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-xs font-medium uppercase tracking-widest text-muted hover:text-light transition-colors duration-200"
          >
            {l.label}
          </a>
        ))}
      </div>

      <a
        href="#contacto"
        className="bg-blue hover:bg-blue-light text-white text-xs font-semibold uppercase tracking-widest px-5 py-2.5 transition-colors duration-200"
      >
        Solicitar cotización
      </a>
    </nav>
  );
}
