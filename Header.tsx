"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Scale } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#capacitaciones", label: "Capacitaciones" },
  { href: "#normatividad", label: "Normatividad" },
  { href: "#por-que", label: "¿Por qué trabajar conmigo?" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="max-w-content mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <button
          onClick={() => handleClick("#inicio")}
          className="flex items-center gap-2 group"
          aria-label="Ir al inicio"
        >
          <Scale className="w-5 h-5 text-gold" strokeWidth={1.5} />
          <span className="font-display text-xl tracking-wide text-navy">
            Valentina Giraldo
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleClick(l.href)}
              className="text-[13px] tracking-wide text-navy/80 hover:text-gold transition-colors duration-300 font-medium"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => handleClick("#contacto")}
          className="hidden lg:inline-flex items-center border border-gold text-navy text-[13px] font-medium tracking-wide px-5 py-2.5 hover:bg-gold hover:text-white transition-all duration-300"
        >
          Consultar disponibilidad
        </button>

        <button
          className="lg:hidden text-navy"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="lg:hidden bg-white border-t border-navy/5 overflow-hidden"
        >
          <div className="flex flex-col px-6 py-4 gap-1">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleClick(l.href)}
                className="text-left py-3 text-sm text-navy/80 hover:text-gold border-b border-navy/5 last:border-0"
              >
                {l.label}
              </button>
            ))}
          </div>
        </motion.nav>
      )}
    </motion.header>
  );
}
