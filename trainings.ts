export type Capacitacion = {
  id: string;
  nombre: string;
  objetivo: string;
  dirigidaA: string;
  duracion: string;
  modalidad: string;
  beneficios: string;
};

export const capacitaciones: Capacitacion[] = [
  {
    id: "requisitos-legales",
    nombre: "Requisitos legales en SST",
    objetivo:
      "Dar a conocer el marco normativo vigente en Seguridad y Salud en el Trabajo y cómo aplica a la operación de la empresa.",
    dirigidaA: "Gerencia, talento humano y responsables del SG-SST.",
    duracion: "2 horas",
    modalidad: "Virtual o presencial",
    beneficios:
      "Reduce el riesgo de sanciones y facilita la actualización de la matriz legal de la empresa.",
  },
  {
    id: "politica-objetivos",
    nombre: "Política y objetivos del SG-SST",
    objetivo:
      "Enseñar a construir y divulgar una política de SST coherente con la actividad económica y los riesgos reales de la empresa.",
    dirigidaA: "Alta dirección y coordinadores de SG-SST.",
    duracion: "1.5 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Alinea el compromiso gerencial con el sistema de gestión y facilita las auditorías.",
  },
  {
    id: "copasst",
    nombre: "Formación de vigías y COPASST",
    objetivo:
      "Capacitar a los miembros del Comité Paritario en sus funciones, responsabilidades y forma de actuación.",
    dirigidaA: "Miembros electos y designados al COPASST.",
    duracion: "8 horas (certificable)",
    modalidad: "Virtual o presencial",
    beneficios: "Comité activo y funcional, cumpliendo con la Resolución 2013 de 1986.",
  },
  {
    id: "comite-convivencia",
    nombre: "Comité de Convivencia Laboral",
    objetivo:
      "Formar a los integrantes del comité en la gestión de quejas y el trámite interno de posibles casos de acoso laboral.",
    dirigidaA: "Miembros del Comité de Convivencia y talento humano.",
    duracion: "4 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Procedimiento interno claro y ágil frente a conflictos laborales.",
  },
  {
    id: "acoso-laboral",
    nombre: "Prevención del acoso laboral",
    objetivo:
      "Sensibilizar a los colaboradores sobre las conductas constitutivas de acoso laboral y los canales para reportarlas.",
    dirigidaA: "Todos los niveles de la organización.",
    duracion: "2 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Ambiente laboral más sano y menor exposición a demandas por acoso.",
  },
  {
    id: "investigacion-accidentes",
    nombre: "Investigación de accidentes de trabajo",
    objetivo:
      "Entrenar en la metodología de análisis de causas y en el diligenciamiento del formato de investigación exigido por la ARL.",
    dirigidaA: "COPASST, jefes de área y responsables de SST.",
    duracion: "4 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Investigaciones sólidas que fortalecen la defensa de la empresa ante la ARL.",
  },
  {
    id: "inspecciones",
    nombre: "Inspecciones de seguridad",
    objetivo:
      "Enseñar a planear y ejecutar inspecciones planeadas a instalaciones, equipos y condiciones de trabajo.",
    dirigidaA: "COPASST y supervisores de área.",
    duracion: "3 horas",
    modalidad: "Presencial recomendada",
    beneficios: "Identificación temprana de condiciones inseguras antes de que generen accidentes.",
  },
  {
    id: "auditoria-interna",
    nombre: "Auditoría interna del SG-SST",
    objetivo:
      "Capacitar en la planeación y ejecución de la auditoría anual obligatoria del sistema de gestión.",
    dirigidaA: "Coordinadores de SST y equipo auditor interno.",
    duracion: "6 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Cumplimiento del ciclo PHVA y preparación para inspecciones externas.",
  },
  {
    id: "gestion-documental",
    nombre: "Gestión documental del SG-SST",
    objetivo:
      "Enseñar a organizar, controlar y actualizar la documentación exigida por los estándares mínimos.",
    dirigidaA: "Responsables de SST y talento humano.",
    duracion: "3 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Documentación ordenada y disponible para auditorías en cualquier momento.",
  },
  {
    id: "contratistas",
    nombre: "Gestión de contratistas en SST",
    objetivo:
      "Explicar las obligaciones de verificación, afiliación y control que debe ejercer la empresa sobre sus contratistas.",
    dirigidaA: "Compras, contratación y coordinación de SST.",
    duracion: "3 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Reducción del riesgo de responsabilidad solidaria frente a accidentes de contratistas.",
  },
  {
    id: "emergencias",
    nombre: "Plan de emergencias y brigadas",
    objetivo:
      "Formar a los colaboradores en el plan de emergencias, rutas de evacuación y actuación de brigadas.",
    dirigidaA: "Brigadistas y todo el personal.",
    duracion: "4 horas",
    modalidad: "Presencial",
    beneficios: "Empresa mejor preparada para responder ante emergencias reales.",
  },
  {
    id: "proteccion-datos",
    nombre: "Protección de datos personales en salud",
    objetivo:
      "Capacitar sobre el tratamiento adecuado de historias clínicas y exámenes médicos ocupacionales conforme a la Ley 1581.",
    dirigidaA: "Talento humano y personal de salud ocupacional.",
    duracion: "2 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Menor riesgo de sanciones por manejo indebido de información sensible de salud.",
  },
  {
    id: "reglamento-interno",
    nombre: "Socialización del Reglamento Interno de Trabajo",
    objetivo:
      "Dar a conocer los derechos, deberes y procedimientos establecidos en el reglamento interno vigente.",
    dirigidaA: "Todos los colaboradores nuevos y antiguos.",
    duracion: "1.5 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Mayor claridad sobre las reglas internas y reducción de conflictos por desconocimiento.",
  },
  {
    id: "manual-disciplinario",
    nombre: "Aplicación del Manual Disciplinario",
    objetivo:
      "Entrenar a los líderes en la aplicación correcta y proporcional del procedimiento disciplinario interno.",
    dirigidaA: "Jefes de área y talento humano.",
    duracion: "3 horas",
    modalidad: "Virtual o presencial",
    beneficios: "Sanciones disciplinarias bien fundamentadas y con menor riesgo de ser controvertidas.",
  },
];
