import { Scale } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-deep border-t border-white/5">
      <div className="max-w-content mx-auto px-6 md:px-10 py-14">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <Scale className="w-5 h-5 text-gold" strokeWidth={1.4} />
              <span className="font-display text-lg text-white">Valentina Giraldo</span>
            </div>
            <p className="text-xs tracking-wide text-gold uppercase mb-3">Abogada</p>
            <p className="text-[13px] text-white/45 leading-relaxed">
              Asesoría jurídica por horas con enfoque en Seguridad y Salud en el Trabajo (SG-SST).
            </p>
          </div>

          <div className="flex flex-col gap-2 text-[13px] text-white/50">
            <a href="mailto:valentinagqabogada@gmail.com" className="hover:text-gold transition-colors">
              valentinagqabogada@gmail.com
            </a>
            <a href="tel:+573195499372" className="hover:text-gold transition-colors">
              +57 319 549 9372
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 text-[12px] text-white/35">
          © {new Date().getFullYear()} Valentina Giraldo. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
