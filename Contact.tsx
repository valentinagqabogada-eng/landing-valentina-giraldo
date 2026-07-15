"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, Scale } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="relative py-24 md:py-32 bg-navy navy-texture overflow-hidden">
      <div className="max-w-content mx-auto px-6 md:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <p className="eyebrow mb-4">Hablemos</p>
          <h2 className="font-display text-3xl md:text-[2.6rem] text-white font-semibold leading-tight">
            Consulta la disponibilidad de tu asesoría
          </h2>
          <p className="mt-5 text-white/60 text-[15px] leading-relaxed">
            Si tu empresa necesita apoyo jurídico en Seguridad y Salud en el Trabajo, puedes
            comunicarte conmigo para conocer tu caso y definir la mejor alternativa de
            acompañamiento.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="max-w-xl mx-auto bg-white/[0.04] border border-white/10 backdrop-blur-sm p-8 md:p-10"
        >
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
            <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5 text-gold" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-display text-lg text-white">Valentina Giraldo</p>
              <p className="text-xs tracking-wide text-gold uppercase">Abogada</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <a
              href="tel:+573195499372"
              className="flex flex-col items-center gap-2.5 text-center py-6 px-3 border border-white/10 hover:border-gold/50 hover:bg-white/[0.03] transition-all duration-300"
            >
              <Phone className="w-5 h-5 text-gold" strokeWidth={1.4} />
              <span className="text-[13px] text-white/80">Llamar</span>
              <span className="text-[11px] text-white/40">+57 319 549 9372</span>
            </a>
            <a
              href="mailto:valentinagqabogada@gmail.com"
              className="flex flex-col items-center gap-2.5 text-center py-6 px-3 border border-white/10 hover:border-gold/50 hover:bg-white/[0.03] transition-all duration-300"
            >
              <Mail className="w-5 h-5 text-gold" strokeWidth={1.4} />
              <span className="text-[13px] text-white/80">Enviar correo</span>
              <span className="text-[11px] text-white/40 break-all px-1">valentinagqabogada@gmail.com</span>
            </a>
            <a
              href="https://wa.me/573195499372"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2.5 text-center py-6 px-3 border border-white/10 hover:border-gold/50 hover:bg-white/[0.03] transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 text-gold" strokeWidth={1.4} />
              <span className="text-[13px] text-white/80">WhatsApp</span>
              <span className="text-[11px] text-white/40">+57 319 549 9372</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
