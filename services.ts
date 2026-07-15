export type Servicio = {
  id: string;
  nombre: string;
  resumen: string;
  queEs: string;
  porQueImportante: string;
  comoAyudo: string;
  documentos: string[];
  capacitacionesIds: string[];
  normasIds: string[];
};

export const servicios: Servicio[] = [
  {
    id: "requisitos-legales",
    nombre: "Requisitos Legales",
    resumen: "Identificación y actualización del marco normativo aplicable a tu empresa.",
    queEs:
      "Es el conjunto de normas, decretos y resoluciones en materia de Seguridad y Salud en el Trabajo que aplican de manera específica a tu empresa según su actividad económica, tamaño y nivel de riesgo. Se materializa en la llamada matriz legal.",
    porQueImportante:
      "No conocer con precisión qué normas te aplican genera vacíos de cumplimiento que el Ministerio del Trabajo detecta fácilmente en una inspección, y deja a la empresa sin argumentos sólidos frente a reclamaciones de trabajadores o autoridades.",
    comoAyudo:
      "Elaboro y actualizo tu matriz de requisitos legales, identifico los vacíos normativos existentes y te acompaño en el cierre de brechas mediante un plan de acción priorizado y realista para tu operación.",
    documentos: [
      "Matriz de requisitos legales en SST",
      "Diagnóstico de cumplimiento normativo",
      "Plan de acción para cierre de brechas",
      "Informe de actualización normativa periódica",
    ],
    capacitacionesIds: ["requisitos-legales"],
    normasIds: ["decreto-1072", "resolucion-0312"],
  },
  {
    id: "politica-objetivos",
    nombre: "Política y Objetivos",
    resumen: "Diseño de la política y los objetivos del SG-SST, firmados y divulgados correctamente.",
    queEs:
      "La política de SST es la declaración formal del compromiso de la alta dirección con la seguridad y salud de los trabajadores, mientras que los objetivos son las metas medibles que la operacionalizan cada año.",
    porQueImportante:
      "Una política genérica, sin firma vigente o desconocida por los trabajadores, es una de las primeras observaciones que hacen los auditores y refleja falta de compromiso gerencial ante cualquier autoridad.",
    comoAyudo:
      "Redacto una política de SST ajustada a la realidad y los riesgos de tu empresa, defino objetivos medibles alineados al ciclo PHVA y diseño la estrategia de divulgación a todos los niveles de la organización.",
    documentos: [
      "Política de Seguridad y Salud en el Trabajo",
      "Objetivos y metas anuales del SG-SST",
      "Acta de aprobación por la alta dirección",
      "Plan de divulgación a los trabajadores",
    ],
    capacitacionesIds: ["politica-objetivos"],
    normasIds: ["decreto-1072"],
  },
  {
    id: "copasst",
    nombre: "COPASST",
    resumen: "Conformación, elección y funcionamiento del Comité Paritario de Seguridad y Salud en el Trabajo.",
    queEs:
      "El COPASST es el organismo bipartito, conformado por representantes del empleador y de los trabajadores, encargado de promover y vigilar las condiciones de seguridad y salud en el trabajo dentro de la empresa.",
    porQueImportante:
      "Es obligatorio en empresas con diez o más trabajadores. Su ausencia o inactividad es una de las evidencias más frecuentes de incumplimiento en las auditorías del Ministerio del Trabajo.",
    comoAyudo:
      "Acompaño el proceso de elección democrática, la posesión formal del comité, la elaboración del reglamento interno del COPASST y el seguimiento documental de sus reuniones periódicas.",
    documentos: [
      "Convocatoria y acta de elección del COPASST",
      "Acto de nombramiento y posesión",
      "Reglamento interno del comité",
      "Actas de reunión y seguimiento a compromisos",
    ],
    capacitacionesIds: ["copasst"],
    normasIds: ["resolucion-2013", "decreto-1072"],
  },
  {
    id: "comite-convivencia",
    nombre: "Comité de Convivencia",
    resumen: "Constitución y funcionamiento del comité que previene y gestiona conflictos laborales.",
    queEs:
      "Es el órgano encargado de recibir y tramitar internamente las quejas relacionadas con posibles conductas de acoso laboral, buscando soluciones confidenciales y conciliadas antes de que escalen a instancias judiciales.",
    porQueImportante:
      "Su ausencia deja a la empresa sin un mecanismo interno de gestión temprana del conflicto, lo que incrementa el riesgo de que los casos terminen directamente en demandas laborales.",
    comoAyudo:
      "Apoyo la conformación del comité, la elaboración de su reglamento y del procedimiento interno de quejas, así como el acompañamiento jurídico en la gestión confidencial de casos reportados.",
    documentos: [
      "Acta de conformación del Comité de Convivencia",
      "Reglamento interno del comité",
      "Procedimiento de gestión de quejas",
      "Formato de queja y seguimiento de casos",
    ],
    capacitacionesIds: ["comite-convivencia"],
    normasIds: ["ley-1010"],
  },
  {
    id: "acoso-laboral",
    nombre: "Acoso Laboral",
    resumen: "Prevención, atención y manejo jurídico de casos de acoso laboral.",
    queEs:
      "Comprende las conductas de persecución, hostigamiento, discriminación o entorpecimiento laboral definidas por la Ley 1010 de 2006, así como los mecanismos legales para prevenirlas y sancionarlas.",
    porQueImportante:
      "Un caso mal gestionado puede derivar en demandas laborales, indemnizaciones y afectaciones reputacionales serias para la empresa, además del impacto humano sobre los colaboradores involucrados.",
    comoAyudo:
      "Brindo asesoría jurídica confidencial en la gestión de casos reportados, reviso la fundamentación de las quejas, oriento la respuesta institucional adecuada y diseño medidas preventivas ajustadas a tu organización.",
    documentos: [
      "Protocolo de prevención del acoso laboral",
      "Concepto jurídico sobre casos reportados",
      "Medidas preventivas y correctivas",
      "Registro de seguimiento de casos gestionados",
    ],
    capacitacionesIds: ["acoso-laboral"],
    normasIds: ["ley-1010"],
  },
  {
    id: "investigacion-accidentes",
    nombre: "Investigación de Accidentes",
    resumen: "Metodología y acompañamiento jurídico en la investigación de accidentes e incidentes.",
    queEs:
      "Es el proceso técnico y documental mediante el cual se identifican las causas básicas e inmediatas de un accidente o incidente de trabajo, con el fin de establecer medidas que eviten su repetición.",
    porQueImportante:
      "Una investigación deficiente debilita gravemente la posición jurídica de la empresa frente a reclamaciones derivadas del accidente y frente a la propia ARL.",
    comoAyudo:
      "Acompaño la conformación del equipo investigador, reviso el diligenciamiento del formato exigido por la Resolución 1401, verifico plazos de reporte y brindo respaldo jurídico frente a procesos derivados del evento.",
    documentos: [
      "Formato de investigación de accidente o incidente",
      "Informe de causas básicas e inmediatas",
      "Plan de acción correctivo y preventivo",
      "Reporte a la ARL dentro de los plazos legales",
    ],
    capacitacionesIds: ["investigacion-accidentes"],
    normasIds: ["resolucion-1401", "decreto-1072"],
  },
  {
    id: "inspecciones-auditorias",
    nombre: "Inspecciones y Auditorías",
    resumen: "Preparación de inspecciones planeadas y auditoría interna anual del SG-SST.",
    queEs:
      "Las inspecciones de seguridad identifican condiciones de riesgo en instalaciones y equipos, mientras que la auditoría interna evalúa de forma integral el cumplimiento del ciclo PHVA del sistema de gestión.",
    porQueImportante:
      "La auditoría interna anual es un estándar mínimo obligatorio; no realizarla, o hacerla de forma superficial, es una de las observaciones más comunes en las visitas del Ministerio del Trabajo.",
    comoAyudo:
      "Diseño el programa de inspecciones planeadas, estructuro el plan de auditoría interna anual, reviso hallazgos y te acompaño en la elaboración del plan de mejoramiento correspondiente.",
    documentos: [
      "Programa anual de inspecciones planeadas",
      "Formatos de inspección por área o proceso",
      "Programa de auditoría interna del SG-SST",
      "Informe de auditoría y plan de mejoramiento",
    ],
    capacitacionesIds: ["inspecciones", "auditoria-interna"],
    normasIds: ["resolucion-0312", "decreto-1072"],
  },
  {
    id: "gestion-documental",
    nombre: "Gestión Documental",
    resumen: "Organización y control de la documentación exigida por el SG-SST.",
    queEs:
      "Es el conjunto de controles que garantizan que los documentos del sistema de gestión estén actualizados, sean fácilmente ubicables y conserven la evidencia necesaria frente a cualquier auditoría.",
    porQueImportante:
      "Documentación desordenada, desactualizada o inexistente es motivo directo de baja calificación en los estándares mínimos, incluso cuando la gestión real de la empresa es adecuada.",
    comoAyudo:
      "Diseño el sistema de control documental, defino codificación y versiones, organizo el archivo del SG-SST y te entrego un check list de documentación mínima obligatoria permanentemente actualizado.",
    documentos: [
      "Procedimiento de control de documentos y registros",
      "Listado maestro de documentos del SG-SST",
      "Check list de documentación mínima obligatoria",
      "Archivo organizado por estándar mínimo",
    ],
    capacitacionesIds: ["gestion-documental"],
    normasIds: ["resolucion-0312", "decreto-1072"],
  },
  {
    id: "contratistas",
    nombre: "Contratistas",
    resumen: "Gestión jurídica de la seguridad y salud en el trabajo con contratistas y proveedores.",
    queEs:
      "Comprende las obligaciones legales de verificación, afiliación al sistema de seguridad social y control de las condiciones de SST de los contratistas y su personal que operan dentro o para la empresa.",
    porQueImportante:
      "La falta de control sobre contratistas puede generar responsabilidad solidaria de la empresa frente a accidentes o incumplimientos de sus proveedores.",
    comoAyudo:
      "Elaboro el procedimiento de gestión de contratistas, diseño los formatos de verificación de afiliación y controles de SST, y reviso las cláusulas contractuales relacionadas con seguridad y salud en el trabajo.",
    documentos: [
      "Procedimiento de gestión de contratistas en SST",
      "Formato de verificación de afiliación al sistema",
      "Cláusulas contractuales de SST",
      "Matriz de control de contratistas",
    ],
    capacitacionesIds: ["contratistas"],
    normasIds: ["decreto-1072", "resolucion-0312"],
  },
  {
    id: "emergencias",
    nombre: "Emergencias",
    resumen: "Plan de prevención, preparación y respuesta ante emergencias.",
    queEs:
      "Es el conjunto de acciones, recursos y procedimientos definidos para prevenir, prepararse y responder ante situaciones de emergencia que puedan afectar a los trabajadores, visitantes o instalaciones.",
    porQueImportante:
      "Un plan de emergencias inexistente o desactualizado deja a la empresa sin respuesta estructurada ante un evento real, con consecuencias legales y humanas graves.",
    comoAyudo:
      "Elaboro o actualizo el plan de emergencias, apoyo la conformación de brigadas, diseño rutas de evacuación y coordino simulacros junto con la documentación de soporte correspondiente.",
    documentos: [
      "Plan de prevención, preparación y respuesta ante emergencias",
      "Análisis de vulnerabilidad y amenazas",
      "Conformación y funciones de brigadas",
      "Informe de simulacros realizados",
    ],
    capacitacionesIds: ["emergencias"],
    normasIds: ["decreto-1072"],
  },
  {
    id: "proteccion-datos",
    nombre: "Protección de Datos",
    resumen: "Tratamiento legal de datos personales y de salud de los trabajadores.",
    queEs:
      "Regula la forma en que la empresa recolecta, almacena, usa y protege la información personal y de salud de sus trabajadores, en especial los resultados de exámenes médicos ocupacionales.",
    porQueImportante:
      "Los datos de salud son información sensible; su manejo inadecuado genera responsabilidad directa ante la Superintendencia de Industria y Comercio, además de vulnerar derechos fundamentales de los trabajadores.",
    comoAyudo:
      "Elaboro la política de tratamiento de datos personales, reviso los formatos de autorización, y diseño protocolos de reserva y custodia de historias clínicas y exámenes médicos ocupacionales.",
    documentos: [
      "Política de tratamiento de datos personales",
      "Formato de autorización para tratamiento de datos",
      "Protocolo de custodia de historias clínicas",
      "Procedimiento frente a incidentes de seguridad de la información",
    ],
    capacitacionesIds: ["proteccion-datos"],
    normasIds: ["ley-1581"],
  },
  {
    id: "reglamento-interno",
    nombre: "Reglamento Interno",
    resumen: "Elaboración y actualización del Reglamento Interno de Trabajo.",
    queEs:
      "Es el documento que fija las condiciones que debe cumplir el trabajador en la prestación de sus servicios, incluyendo horarios, obligaciones, prohibiciones y procedimientos disciplinarios.",
    porQueImportante:
      "Un reglamento desactualizado o mal fundamentado puede ser inaplicable, dejando a la empresa sin herramienta legal válida para exigir cumplimiento o aplicar sanciones.",
    comoAyudo:
      "Elaboro o actualizo el Reglamento Interno de Trabajo conforme al Código Sustantivo del Trabajo, gestiono su publicación formal y diseño la estrategia de socialización con los colaboradores.",
    documentos: [
      "Reglamento Interno de Trabajo actualizado",
      "Acto administrativo de publicación",
      "Constancia de socialización a colaboradores",
      "Anexos de horarios y escalas salariales",
    ],
    capacitacionesIds: ["reglamento-interno"],
    normasIds: ["cst"],
  },
  {
    id: "manual-disciplinario",
    nombre: "Manual Disciplinario",
    resumen: "Diseño del procedimiento disciplinario interno y acompañamiento en su aplicación.",
    queEs:
      "Es la herramienta que define el debido proceso interno para investigar y sancionar faltas de los trabajadores, garantizando derecho de defensa y proporcionalidad en las decisiones.",
    porQueImportante:
      "Aplicar sanciones sin un procedimiento claro y respetuoso del debido proceso expone a la empresa a que dichas sanciones sean declaradas nulas o a demandas por despido indebido.",
    comoAyudo:
      "Elaboro el manual disciplinario, diseño el procedimiento de investigación interna paso a paso y acompaño jurídicamente la aplicación de sanciones en casos concretos.",
    documentos: [
      "Manual disciplinario interno",
      "Procedimiento de investigación y descargos",
      "Formatos de citación y notificación",
      "Concepto jurídico sobre casos disciplinarios",
    ],
    capacitacionesIds: ["manual-disciplinario"],
    normasIds: ["cst", "ley-1010"],
  },
];
