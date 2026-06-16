export default function Footer() {
  return (
    <footer
      className="px-16 py-10 flex items-center justify-between"
      style={{ background: "#0A0C10", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <a href="#" className="font-barlow text-2xl font-extrabold tracking-widest text-light">
        HYDRO<span className="text-blue">VEX</span>
      </a>
      <p className="text-xs text-gray/60">
        © {new Date().getFullYear()} HYDROVEX Industrial. Todos los derechos reservados.
      </p>
      <div className="flex gap-6">
        <a href="#" className="text-[0.78rem] text-gray/50 hover:text-muted transition-colors">
          Aviso de privacidad
        </a>
        <a href="#" className="text-[0.78rem] text-gray/50 hover:text-muted transition-colors">
          Términos
        </a>
      </div>
    </footer>
  );
}
