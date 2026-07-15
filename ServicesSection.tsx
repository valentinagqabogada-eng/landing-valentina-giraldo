"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileCheck2, Target, Users, HeartHandshake, ShieldAlert, Search,
  ClipboardCheck, FolderOpen, HardHat, Siren, Lock, BookText, Gavel,
  ChevronRight, Mail,
} from "lucide-react";
import { servicios } from "@/data/services";
import { capacitaciones } from "@/data/trainings";
import { normatividadGeneral } from "@/data/normativity";

const icons: Record<string, any> = {
  "requisitos-legales": FileCheck2,
  "politica-objetivos": Target,
  copasst: Users,
  "comite-convivencia": HeartHandshake,
  "acoso-laboral": ShieldAlert,
  "investigacion-accidentes": Search,
  "inspecciones-auditorias": ClipboardCheck,
  "gestion-documental": FolderOpen,
  contratistas: HardHat,
  emergencias: Siren,
  "proteccion-datos": Lock,
  "reglamento-interno": BookText,
  "manual-disciplinario": Gavel,
};

export default function ServicesSection() {
  const [activeId, setActiveId] = useState(servicios[0].id);
  const active = servicios.find((s) => s.id === activeId)!;
  const normas = normatividadGeneral.filter((n) => active.normasIds.includes(n.id));
  const cursos = capacitaciones.filter((c) => active.capacitacionesIds.includes(c.id));

  return (
    <section id="servicios" className="py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-14"
        >
          <p className="eyebrow mb-4">Áreas de acompañamiento</p>
          <h2 className="font-display text-3xl md:text-4xl text-navy font-semibold">Servicios</h2>
          <p className="mt-4 text-navy/60 text-[15px] leading-relaxed">
            Selecciona un área del SG-SST para conocer el detalle del acompañamiento jurídico
            que ofrezco, la documentación asociada y la normatividad aplicable.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-12">
          {/* Sidebar / mobile chips */}
          <nav
            aria-label="Categorías de servicios"
            className="lg:sticky lg:top-28 lg:self-start flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-2 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0"
          >
            {servicios.map((s) => {
              const Icon = icons[s.id];
              const isActive = s.id === activeId;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  className={`group flex items-center gap-3 shrink-0 lg:shrink text-left px-4 py-3 border-l-2 transition-all duration-300 whitespace-nowrap lg:whitespace-normal ${
                    isActive
                      ? "border-gold bg-gold/[0.06] text-navy"
                      : "border-transparent text-navy/55 hover:text-navy hover:bg-navy/[0.03]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${isActive ? "text-gold" : "text-navy/40 group-hover:text-gold"}`}
                    strokeWidth={1.4}
                  />
                  <span className="text-[13.5px] font-medium tracking-wide">{s.nombre}</span>
                </button>
              );
            })}
          </nav>

          {/* Panel */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-8 pb-8 border-b border-navy/10">
                  <p className="eyebrow mb-2">{active.nombre}</p>
                  <h3 className="font-display text-2xl md:text-[1.7rem] text-navy font-semibold">
                    {active.resumen}
                  </h3>
                </div>

                <div className="space-y-10">
                  <Block num="01" title="¿Qué es?" text={active.queEs} />
                  <Block num="02" title="¿Por qué es importante?" text={active.porQueImportante} />
                  <Block num="03" title="¿Cómo puedo ayudarte?" text={active.comoAyudo} />

                  <div>
                    <SectionHeading num="04" title="Documentos que elaboro o apoyo" />
                    <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 mt-4">
                      {active.documentos.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-[14px] text-navy/70">
                          <ChevronRight className="w-3.5 h-3.5 text-gold mt-1 shrink-0" strokeWidth={2} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {cursos.length > 0 && (
                    <div>
                      <SectionHeading num="05" title="Capacitaciones relacionadas" />
                      <div className="mt-4 space-y-3">
                        {cursos.map((c) => (
                          <div key={c.id} className="bg-offwhite p-5">
                            <p className="font-display text-[16px] text-navy mb-1">{c.nombre}</p>
                            <p className="text-[13px] text-navy/60 leading-relaxed">
                              Dirigida a {c.dirigidaA.toLowerCase()} · {c.duracion} · {c.modalidad}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <SectionHeading num="06" title="Normatividad aplicable" />
                    <div className="mt-4 space-y-4">
                      {normas.map((n) => (
                        <div key={n.id} className="border border-navy/10 p-5 md:p-6">
                          <div className="flex items-baseline justify-between gap-4 mb-3">
                            <p className="font-display text-lg text-navy">{n.nombre}</p>
                            <span className="text-xs text-gold shrink-0">{n.anio}</span>
                          </div>
                          <dl className="space-y-2.5 text-[13.5px] leading-relaxed text-navy/65">
                            <div>
                              <dt className="font-medium text-navy/85 inline">¿Qué regula? </dt>
                              <dd className="inline">{n.queRegula}</dd>
                            </div>
                            <div>
                              <dt className="font-medium text-navy/85 inline">¿Por qué es importante? </dt>
                              <dd className="inline">{n.porQueExiste}</dd>
                            </div>
                            <div>
                              <dt className="font-medium text-navy/85 inline">¿Cómo impacta a la empresa? </dt>
                              <dd className="inline">{n.comoImpacta}</dd>
                            </div>
                          </dl>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <a
                      href="mailto:valentinagqabogada@gmail.com"
                      className="inline-flex items-center gap-2 text-sm font-medium text-navy border-b border-gold pb-1 hover:text-gold transition-colors"
                    >
                      <Mail className="w-4 h-4" strokeWidth={1.5} />
                      Solicitar asesoría en {active.nombre.toLowerCase()}
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ num, title }: { num: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gold font-medium tracking-wider">{num}</span>
      <h4 className="font-display text-xl text-navy">{title}</h4>
    </div>
  );
}

function Block({ num, title, text }: { num: string; title: string; text: string }) {
  return (
    <div>
      <SectionHeading num={num} title={title} />
      <p className="mt-3 text-[14.5px] leading-relaxed text-navy/65 max-w-2xl">{text}</p>
    </div>
  );
}
