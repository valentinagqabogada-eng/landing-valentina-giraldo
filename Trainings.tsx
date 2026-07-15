"use client";

import { motion } from "framer-motion";
import { Clock, Users2, Monitor } from "lucide-react";
import { capacitaciones } from "@/data/trainings";

export default function Trainings() {
  return (
    <section id="capacitaciones" className="py-24 md:py-32 bg-offwhite">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-14"
        >
          <p className="eyebrow mb-4">Formación empresarial</p>
          <h2 className="font-display text-3xl md:text-4xl text-navy font-semibold">Capacitaciones</h2>
          <p className="mt-4 text-navy/60 text-[15px] leading-relaxed">
            Programas de formación diseñados para fortalecer las competencias de tu equipo en
            cada frente del Sistema de Gestión de Seguridad y Salud en el Trabajo.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {capacitaciones.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="bg-white p-7 flex flex-col gap-3.5 border border-navy/[0.06] hover:border-gold/40 transition-colors duration-300"
            >
              <h3 className="font-display text-[19px] text-navy leading-snug">{c.nombre}</h3>
              <p className="text-[13.5px] text-navy/60 leading-relaxed">{c.objetivo}</p>

              <div className="mt-1 pt-3.5 border-t border-navy/[0.07] space-y-2 text-[12.5px] text-navy/55">
                <p className="flex items-start gap-2">
                  <Users2 className="w-3.5 h-3.5 text-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                  {c.dirigidaA}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-gold shrink-0" strokeWidth={1.5} />
                  {c.duracion}
                </p>
                <p className="flex items-center gap-2">
                  <Monitor className="w-3.5 h-3.5 text-gold shrink-0" strokeWidth={1.5} />
                  {c.modalidad}
                </p>
              </div>

              <p className="text-[12.5px] text-navy/50 leading-relaxed italic mt-1">
                {c.beneficios}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <a
            href="mailto:valentinagqabogada@gmail.com"
            className="inline-flex items-center gap-2 bg-navy text-white text-sm font-medium tracking-wide px-7 py-3.5 hover:bg-gold transition-colors duration-300"
          >
            Agendar una capacitación para mi equipo
          </a>
        </motion.div>
      </div>
    </section>
  );
}
