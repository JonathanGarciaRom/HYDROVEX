"use client";

import { useState } from "react";

const serviceTypes = [
  "Red hidráulica industrial",
  "Sistema de drenaje",
  "Vapor y fluidos de proceso",
  "Sistema contra incendio",
  "Mantenimiento preventivo",
  "Otro",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({
    name: "", company: "", email: "", service: "", message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Replace this with your email API (Resend, Formspree, etc.)
    // Example: await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
    await new Promise((r) => setTimeout(r, 1200)); // simulate request
    setStatus("sent");
  };

  const contactItems = [
    {
      label: "Teléfono directo",
      value: "+52 (222) 500 0000",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
        </svg>
      ),
    },
    {
      label: "Correo electrónico",
      value: "proyectos@hydrovex.mx",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
    },
    {
      label: "Oficinas",
      value: "Puebla, Puebla — México",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
    },
  ];

  return (
    <section id="contacto" className="px-16 py-24 bg-dark">
      <div className="grid grid-cols-2 gap-20 items-start">

        {/* Left — info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-6 h-0.5 bg-blue" />
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-blue">Hablemos</span>
          </div>
          <h2 className="font-barlow text-[clamp(2.2rem,4vw,3.2rem)] font-bold uppercase tracking-tight leading-tight mb-4">
            Solicita tu cotización
          </h2>
          <p className="text-sm text-muted leading-relaxed mb-10">
            Cuéntanos tu proyecto. En menos de 24 horas un ingeniero se pondrá en contacto
            para coordinar una visita técnica sin costo.
          </p>

          <div className="flex flex-col gap-5">
            {contactItems.map((item) => (
              <div key={item.label} className="flex gap-4 items-start">
                <div
                  className="w-10 h-10 flex items-center justify-center text-blue flex-shrink-0"
                  style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)" }}
                >
                  {item.icon}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[0.7rem] uppercase tracking-widest text-gray">{item.label}</span>
                  <span className="text-[0.95rem] text-light">{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div>
          {status === "sent" ? (
            <div className="flex flex-col items-start gap-4 py-16">
              <div className="w-12 h-12 rounded-full bg-blue/20 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h3 className="font-barlow text-2xl font-bold uppercase text-light">Solicitud enviada</h3>
              <p className="text-sm text-muted leading-relaxed">
                Gracias por contactarnos. Un ingeniero de nuestro equipo se comunicará contigo
                en menos de 24 horas hábiles.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.72rem] uppercase tracking-widest text-gray">Nombre</label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="Tu nombre completo" required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.72rem] uppercase tracking-widest text-gray">Empresa</label>
                  <input
                    name="company" value={form.company} onChange={handleChange}
                    placeholder="Nombre de tu empresa" required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.72rem] uppercase tracking-widest text-gray">Correo electrónico</label>
                <input
                  type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="correo@empresa.com" required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.72rem] uppercase tracking-widest text-gray">Tipo de proyecto</label>
                <select name="service" value={form.service} onChange={handleChange} required>
                  <option value="" disabled>Selecciona una opción</option>
                  {serviceTypes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.72rem] uppercase tracking-widest text-gray">Descripción del proyecto</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  rows={5}
                  placeholder="Cuéntanos brevemente el alcance, ubicación y tiempos estimados de tu proyecto..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 w-full bg-blue hover:bg-blue-light disabled:opacity-60 text-white text-sm font-semibold uppercase tracking-wider py-3.5 transition-colors duration-200"
              >
                {status === "sending" ? "Enviando..." : "Enviar solicitud"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
