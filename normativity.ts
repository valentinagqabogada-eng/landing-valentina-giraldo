export type Norma = {
  id: string;
  nombre: string;
  anio: string;
  queRegula: string;
  porQueExiste: string;
  comoImpacta: string;
  porQueCumplir: string;
  riesgos: string;
};

export const normatividadGeneral: Norma[] = [
  {
    id: "decreto-1072",
    nombre: "Decreto 1072 de 2015",
    anio: "2015",
    queRegula:
      "Es el Decreto Único Reglamentario del Sector Trabajo. Su capítulo 6 del título 4 de la parte 2 del libro 2 establece la obligación de implementar el Sistema de Gestión de la Seguridad y Salud en el Trabajo (SG-SST) en toda empresa, sin importar su tamaño o actividad económica.",
    porQueExiste:
      "Compila y organiza en un solo cuerpo normativo la reglamentación laboral colombiana dispersa en múltiples decretos, dando claridad sobre las obligaciones de empleadores y trabajadores en materia de SST.",
    comoImpacta:
      "Es la columna vertebral del SG-SST: define ciclo PHVA, estándares mínimos, responsabilidades del empleador y del COPASST, y sirve de base para las auditorías del Ministerio del Trabajo.",
    porQueCumplir:
      "Su incumplimiento habilita sanciones administrativas y compromete la defensa jurídica de la empresa ante accidentes o enfermedades laborales.",
    riesgos:
      "Multas de hasta 500 SMMLV, cierre temporal de la empresa en casos graves y mayor exposición en procesos judiciales derivados de accidentes de trabajo.",
  },
  {
    id: "resolucion-0312",
    nombre: "Resolución 0312 de 2019",
    anio: "2019",
    queRegula:
      "Define los Estándares Mínimos del SG-SST según el número de trabajadores y el nivel de riesgo de la empresa, estableciendo los ítems concretos que deben evaluarse y auditarse.",
    porQueExiste:
      "Busca que la implementación del sistema sea verificable y proporcional al tamaño de cada organización, evitando exigencias iguales para empresas de contextos muy distintos.",
    comoImpacta:
      "Es la guía práctica que determina qué documentos, comités, planes y registros debe tener la empresa, y sirve de checklist para la autoevaluación anual obligatoria.",
    porQueCumplir:
      "El Ministerio del Trabajo la utiliza como referencia directa en inspecciones; una baja calificación en estándares mínimos puede derivar en plan de mejoramiento obligatorio o sanción.",
    riesgos:
      "Sanciones económicas proporcionales a la gravedad del incumplimiento y obligación de ejecutar planes de mejora bajo vigilancia del Ministerio.",
  },
  {
    id: "resolucion-2013",
    nombre: "Resolución 2013 de 1986",
    anio: "1986",
    queRegula:
      "Establece la creación y funcionamiento de los Comités Paritarios de Salud Ocupacional, hoy conocidos como COPASST, en empresas con diez o más trabajadores.",
    porQueExiste:
      "Reconoce la necesidad de que trabajadores y empleador participen conjuntamente en la vigilancia de las condiciones de salud y seguridad en el trabajo.",
    comoImpacta:
      "Obliga a conformar, elegir y capacitar al COPASST, además de documentar sus reuniones, actas y seguimiento a condiciones de riesgo.",
    porQueCumplir:
      "La falta de un COPASST activo se detecta fácilmente en auditorías y es una de las primeras evidencias de un SG-SST incompleto.",
    riesgos:
      "Sanciones por parte del Ministerio del Trabajo y debilidad probatoria de la empresa frente a reclamaciones de trabajadores por condiciones de riesgo no vigiladas.",
  },
  {
    id: "ley-1010",
    nombre: "Ley 1010 de 2006",
    anio: "2006",
    queRegula:
      "Define, previene, corrige y sanciona el acoso laboral en las relaciones de trabajo, estableciendo conductas constitutivas de acoso y el procedimiento para denunciarlas.",
    porQueExiste:
      "Busca proteger la dignidad, la intimidad y la libertad de los trabajadores frente a conductas de hostigamiento, persecución o discriminación en el entorno laboral.",
    comoImpacta:
      "Exige contar con un Comité de Convivencia Laboral, un procedimiento interno de quejas y medidas preventivas frente al acoso.",
    porQueCumplir:
      "Su inobservancia expone a la empresa a demandas laborales, indemnizaciones y afectación reputacional significativa.",
    riesgos:
      "Multas de hasta veinte salarios mínimos al empleador, terminación de contrato con justa causa a favor del trabajador afectado e investigaciones administrativas.",
  },
  {
    id: "resolucion-1401",
    nombre: "Resolución 1401 de 2007",
    anio: "2007",
    queRegula:
      "Reglamenta la investigación de incidentes y accidentes de trabajo, estableciendo metodología, plazos y responsables para su análisis.",
    porQueExiste:
      "Busca que las empresas identifiquen las causas reales de los accidentes para prevenir su repetición, más allá de la simple atención médica al trabajador afectado.",
    comoImpacta:
      "Obliga a conformar un equipo investigador, documentar el evento en los formatos establecidos y remitir la investigación a la ARL dentro de los quince días siguientes.",
    porQueCumplir:
      "Una investigación deficiente o inexistente debilita gravemente la posición de la empresa frente a reclamaciones de origen laboral y procesos ante la ARL.",
    riesgos:
      "Sanciones administrativas, presunción de responsabilidad del empleador y mayor probabilidad de condenas en procesos por accidentes graves o mortales.",
  },
  {
    id: "ley-1581",
    nombre: "Ley 1581 de 2012",
    anio: "2012",
    queRegula:
      "Es el régimen general de protección de datos personales en Colombia, aplicable a toda base de datos que contenga información de trabajadores, candidatos o terceros.",
    porQueExiste:
      "Garantiza el derecho constitucional al hábeas data, regulando la recolección, uso, almacenamiento y circulación de datos personales.",
    comoImpacta:
      "En el contexto de SG-SST exige tratamiento reservado de historias clínicas, resultados de exámenes médicos ocupacionales y datos sensibles de salud de los trabajadores.",
    porQueCumplir:
      "El manejo de exámenes médicos y condiciones de salud es información sensible; un manejo inadecuado genera responsabilidad directa ante la Superintendencia de Industria y Comercio.",
    riesgos:
      "Multas de hasta 2.000 SMMLV y suspensión de las actividades relacionadas con el tratamiento de datos personales.",
  },
  {
    id: "cst",
    nombre: "Código Sustantivo del Trabajo",
    anio: "Vigente",
    queRegula:
      "Es la norma marco de las relaciones laborales individuales y colectivas en Colombia, incluyendo el Reglamento Interno de Trabajo y el poder disciplinario del empleador.",
    porQueExiste:
      "Establece el equilibrio de derechos y obligaciones entre empleadores y trabajadores en todo tipo de vínculo laboral.",
    comoImpacta:
      "Sustenta jurídicamente el Reglamento Interno de Trabajo, el Manual de Convivencia y Disciplinario, y los procedimientos disciplinarios internos, todos ligados al SG-SST.",
    porQueCumplir:
      "Un reglamento interno desactualizado o mal fundamentado puede ser inaplicable, dejando a la empresa sin herramienta legal para sancionar conductas indebidas.",
    riesgos:
      "Nulidad de sanciones disciplinarias aplicadas, demandas por despidos indebidamente sustentados y pérdida de procesos ante el Ministerio del Trabajo.",
  },
];
