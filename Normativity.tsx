"use client";

import { motion } from "framer-motion";
import { normatividadGeneral } from "@/data/normativity";

export default function Normativity() {
  return (
    <section id="normatividad" className="py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-14"
        >
          <p className="eyebrow mb-4">Marco jurídico</p>
          <h2 className="font-display text-3xl md:text-4xl text-navy font-semibold">Normatividad</h2>
          <p className="mt-4 text-navy/60 text-[15px] leading-relaxed">
            Las normas que sostienen el Sistema de Gestión de Seguridad y Salud en el Trabajo
            en Colombia, explicadas en lenguaje claro para la toma de decisiones empresariales.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-[7px] top-2 bottom-2 w-px bg-navy/10" />
          <div className="space-y-10 md:space-y-14">
            {normatividadGeneral.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="relative md:pl-10"
              >
                <div className="hidden md:block absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-gold border-2 border-white shadow-soft" />
                <div className="bg-offwhite p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-4">
                    <h3 className="font-display text-xl md:text-2xl text-navy">{n.nombre}</h3>
                    <span className="text-xs text-gold tracking-wide">{n.anio}</span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 text-[13.5px] leading-relaxed text-navy/65">
                    <p><span className="font-medium text-navy/85">Qué regula: </span>{n.queRegula}</p>
                    <p><span className="font-medium text-navy/85">Por qué existe: </span>{n.porQueExiste}</p>
                    <p><span className="font-medium text-navy/85">Cómo impacta el SG-SST: </span>{n.comoImpacta}</p>
                    <p><span className="font-medium text-navy/85">Por qué cumplirla: </span>{n.porQueCumplir}</p>
                  </div>
                  <p className="mt-4 pt-4 border-t border-navy/10 text-[13px] text-navy/55">
                    <span className="font-medium text-navy/75">Riesgo de incumplimiento: </span>
                    {n.riesgos}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
