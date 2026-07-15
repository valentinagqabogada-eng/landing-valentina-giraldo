"use client";

import { motion } from "framer-motion";
import { beneficiosPorHoras } from "@/data/misc";

export default function WhyHourly() {
  return (
    <section className="py-24 md:py-32 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <p className="eyebrow mb-4">El modelo</p>
          <h2 className="font-display text-3xl md:text-4xl text-navy font-semibold">
            ¿Por qué contratar asesoría jurídica por horas?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-navy/10">
          {beneficiosPorHoras.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.titulo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-offwhite p-8 flex flex-col gap-4"
              >
                <Icon className="w-6 h-6 text-gold" strokeWidth={1.3} />
                <h3 className="font-display text-lg text-navy leading-snug">{b.titulo}</h3>
                <p className="text-[13.5px] text-navy/60 leading-relaxed">{b.texto}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
