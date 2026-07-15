"use client";

import { motion } from "framer-motion";
import { razonesTrabajarConmigo } from "@/data/misc";
import { ArrowRight } from "lucide-react";

export default function WhyMe() {
  return (
    <section id="por-que" className="py-24 md:py-32 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-14"
        >
          <p className="eyebrow mb-4">Compromiso</p>
          <h2 className="font-display text-3xl md:text-4xl text-navy font-semibold">
            ¿Por qué trabajar conmigo?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {razonesTrabajarConmigo.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.titulo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
                className="bg-white p-8 flex flex-col gap-4"
              >
                <Icon className="w-6 h-6 text-gold" strokeWidth={1.3} />
                <h3 className="font-display text-lg text-navy leading-snug">{r.titulo}</h3>
                <p className="text-[13.5px] text-navy/60 leading-relaxed">{r.texto}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gold-divider max-w-content mx-auto mb-10"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-lg mx-auto"
        >
          <p className="font-display text-xl md:text-2xl text-navy mb-6">
            ¿Tienes dudas sobre el cumplimiento de tu empresa? Conversemos y definamos
            juntos la mejor propuesta de acompañamiento.
          </p>
          <a
            href="mailto:valentinagqabogada@gmail.com"
            className="inline-flex items-center gap-2 text-navy text-sm font-medium border-b border-gold pb-1 hover:text-gold transition-colors"
          >
            Escribir a Valentina
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
