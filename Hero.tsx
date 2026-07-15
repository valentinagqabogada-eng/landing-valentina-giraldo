"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 navy-texture opacity-40" />
      <div className="max-w-content mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-14 lg:gap-10 items-center w-full">
        {/* Left column */}
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="eyebrow mb-5"
          >
            Abogada · Seguridad y Salud en el Trabajo
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-[2.6rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] text-navy font-semibold tracking-tight"
          >
            Servicios jurídicos<br className="hidden sm:block" /> por horas
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 text-lg text-navy/70 font-light max-w-md"
          >
            Asesoría jurídica con enfoque en Seguridad y Salud en el Trabajo (SG-SST).
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-5 text-[15px] leading-relaxed text-navy/60 max-w-md"
          >
            Brindo acompañamiento jurídico a empresas para fortalecer el cumplimiento
            normativo en Seguridad y Salud en el Trabajo mediante asesorías por horas,
            elaboración documental, apoyo en procesos internos y capacitaciones.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="mailto:valentinagqabogada@gmail.com"
              className="inline-flex items-center justify-center gap-2 bg-gold text-white text-sm font-medium tracking-wide px-7 py-3.5 hover:bg-navy transition-colors duration-300"
            >
              Consultar disponibilidad
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <button
              onClick={() =>
                document.querySelector("#servicios")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center justify-center gap-2 border border-navy/20 text-navy text-sm font-medium tracking-wide px-7 py-3.5 hover:border-gold hover:text-gold transition-colors duration-300"
            >
              Ver servicios
            </button>
          </motion.div>
        </div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center lg:items-end"
        >
          <div className="relative w-full max-w-[340px]">
            <div className="absolute -inset-3 border border-gold/60" />
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-offwhite">
              <Image
                src="/images/valentina-giraldo.png"
                alt="Valentina Giraldo, Abogada especializada en Seguridad y Salud en el Trabajo"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 340px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="relative -mt-10 w-[88%] max-w-[300px] bg-white shadow-soft px-6 py-5 border-l-2 border-gold">
            <p className="font-display text-lg text-navy leading-tight">Valentina Giraldo</p>
            <p className="text-xs tracking-wide text-gold uppercase mb-3">Abogada</p>
            <div className="space-y-1.5">
              <a
                href="tel:+573195499372"
                className="flex items-center gap-2 text-[13px] text-navy/70 hover:text-gold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                +57 319 549 9372
              </a>
              <a
                href="mailto:valentinagqabogada@gmail.com"
                className="flex items-center gap-2 text-[13px] text-navy/70 hover:text-gold transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                valentinagqabogada@gmail.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
