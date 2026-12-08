export type PracticeLocation = {
  id: string;
  name: string;
  detail: string;
  mapsQuery: string;
  latitude: number;
  longitude: number;
};

// Zonas de atención (coordenadas a nivel de ciudad, aproximadas).
export const practiceLocations: PracticeLocation[] = [
  {
    id: "concon",
    name: "Concón",
    detail: "Reñaca Norte 265, Concón",
    mapsQuery: "Reñaca Norte 265, Concón, Chile",
    latitude: -32.923,
    longitude: -71.527,
  },
  {
    id: "renaca",
    name: "Reñaca",
    detail: "Zona de atención aproximada",
    mapsQuery: "Reñaca, Viña del Mar, Chile",
    latitude: -32.9797,
    longitude: -71.5436,
  },
  {
    id: "vina-del-mar",
    name: "Viña del Mar",
    detail: "Zona de atención aproximada",
    mapsQuery: "Viña del Mar, Chile",
    latitude: -33.0246,
    longitude: -71.5518,
  },
  {
    id: "ovalle",
    name: "Ovalle",
    detail: "Zona de atención aproximada",
    mapsQuery: "Ovalle, Chile",
    latitude: -30.6011,
    longitude: -71.199,
  },
];

export function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

const whatsappNumber = "56984553536";

/** Builds a wa.me link with an optional pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const site = {
  name: "BO Odontología",
  professional: "Sebastián Benavente Navea",
  role: "Cirujano dentista",
  tagline: "La expresión del arte en cada sonrisa.",
  description:
    "BO Odontología: salud, estética y funcionalidad en tratamientos dentales personalizados. Operatoria, blanqueamiento, limpieza, rehabilitación, carillas directas y tratamiento periodontal en Concón.",
  introduction:
    "Salud, estética y funcionalidad en cada tratamiento. Una odontología personalizada, cercana y atenta a los detalles que marcan la diferencia.",
  email: "benavente.sn@gmail.com",
  phoneDisplay: "+56 9 8455 3536",
  phoneHref: `tel:+${whatsappNumber}`,
  address: {
    street: "Reñaca Norte 265",
    city: "Concón",
    region: "Valparaíso",
    country: "CL",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Reñaca Norte 265, Concón, Chile"),
  instagram: "https://www.instagram.com/Od.Sbenavente",
  messages: {
    booking:
      "Hola, me gustaría agendar una evaluación en BO Odontología.",
    companies:
      "Hola, represento a una empresa y me gustaría solicitar una propuesta del programa BO Empresas.",
  },
  navigation: [
    { label: "Filosofía", href: "#filosofia" },
    { label: "Tratamientos", href: "#tratamientos" },
    { label: "Empresas", href: "#empresas" },
    { label: "Detrás de BO", href: "#detras-de-bo" },
    { label: "Nota BO", href: "#nota-bo" },
    { label: "Contacto", href: "#contacto" },
  ],
  philosophy: [
    "En BO Odontología creemos que cada sonrisa merece una mirada única. Nuestra propuesta nace de integrar salud, estética y funcionalidad, con una especial atención al diseño, la armonía y los detalles que marcan la diferencia. Combinamos conocimiento clínico y criterio estético para desarrollar tratamientos personalizados, buscando resultados naturales y equilibrados.",
    "Nos distingue una forma de trabajar que prioriza la precisión, la dedicación y la cercanía. Escuchamos, comprendemos las expectativas y cuidamos cada etapa del proceso, porque creemos que una buena experiencia es tan importante como el resultado final.",
  ],
  values: ["Precisión", "Dedicación", "Cercanía", "Naturalidad"],
  treatments: [
    {
      title: "Operatoria",
      summary: "Restauraciones estéticas para dientes con caries, fracturas o desgaste.",
      description:
        "La operatoria dental permite tratar dientes afectados por caries, fracturas o desgaste, recuperando su forma, resistencia y función. A través de restauraciones realizadas con materiales estéticos, buscamos devolver la salud y naturalidad a cada diente, conservando al máximo su estructura y logrando una sonrisa armónica.",
    },
    {
      title: "Blanqueamientos",
      summary: "Aclara el tono de tus dientes y disminuye manchas.",
      description:
        "El blanqueamiento dental permite aclarar el tono de tus dientes y disminuir manchas o pigmentaciones. Es un tratamiento estético que busca realzar el color natural de tu sonrisa, respetando las características de cada paciente.",
    },
    {
      title: "Limpieza dental",
      summary: "Elimina placa bacteriana, sarro y manchas superficiales.",
      description:
        "La limpieza dental permite eliminar el biofilm o placa bacteriana, el sarro y las manchas superficiales que se acumulan en los dientes. Es fundamental para mantener las encías saludables, prevenir enfermedades y conservar una buena salud oral.",
    },
    {
      title: "Rehabilitación",
      summary: "Recupera función, comodidad y estética de tu sonrisa.",
      description:
        "La rehabilitación oral permite recuperar la función, la comodidad y la estética de la sonrisa cuando uno o más dientes han perdido parte de su estructura o se encuentran ausentes. Cada tratamiento se planifica de acuerdo con las necesidades de cada paciente, buscando resultados funcionales y naturales.",
    },
    {
      title: "Carillas directas",
      summary: "Mejora forma, tamaño, proporción y color con resina compuesta.",
      description:
        "Las carillas directas son una alternativa estética que permite mejorar la forma, el tamaño, las proporciones y el color de los dientes mediante la aplicación de resina compuesta. Se realizan directamente sobre el diente y se diseñan considerando las características de cada sonrisa, para conseguir un resultado natural y equilibrado.",
    },
    {
      title: "Tratamiento periodontal",
      summary: "Controla la inflamación y la enfermedad de las encías.",
      description:
        "El tratamiento periodontal está orientado a controlar la inflamación y las enfermedades que afectan las encías y los tejidos que sostienen los dientes. A través de procedimientos específicos, buscamos recuperar y mantener la salud de tus encías, ayudando a conservar tus dientes a largo plazo.",
    },
  ],
  firstVisit: [
    {
      title: "Conversación",
      text: "Escuchamos tus inquietudes, expectativas y antecedentes de salud.",
    },
    {
      title: "Evaluación",
      text: "Examen clínico completo para comprender el estado de tu salud oral.",
    },
    {
      title: "Plan personalizado",
      text: "Te explicamos las alternativas, etapas y cuidados de tu tratamiento.",
    },
    {
      title: "Acompañamiento",
      text: "Controles y seguimiento para mantener resultados en el tiempo.",
    },
  ],
  companies: {
    intro: [
      "En BO Odontología creemos que el bienestar de las personas comienza con el acceso a una atención de salud de calidad.",
      "Por eso, desarrollamos alianzas con empresas que buscan incorporar beneficios odontológicos para sus trabajadores y sus familias, acercando la atención dental a su vida cotidiana.",
    ],
    alliance: [
      "Creamos programas de beneficios odontológicos para empresas, diseñados para facilitar el acceso de sus trabajadores a distintos tratamientos dentales bajo condiciones preferenciales.",
      "A través de esta alianza, cada colaborador puede acceder voluntariamente a nuestros servicios y extender este beneficio a un familiar, contando con alternativas de atención adaptadas a sus necesidades.",
    ],
    benefits: [
      {
        title: "Beneficio para trabajadores y sus familias",
        text: "Acceso a condiciones preferenciales en tratamientos odontológicos para el colaborador y un familiar.",
      },
      {
        title: "Bienestar y calidad de vida",
        text: "Una alternativa concreta para contribuir al cuidado de la salud y bienestar de quienes forman parte de tu empresa.",
      },
      {
        title: "Condiciones preferenciales",
        text: "Acceso a tarifas especiales en nuestros tratamientos, facilitando el acceso a la atención odontológica.",
      },
      {
        title: "Sin costo de implementación para la empresa",
        text: "El programa está pensado para que la empresa pueda ofrecer este beneficio sin tener que financiar directamente los tratamientos de sus trabajadores.",
      },
    ],
    whyIntro:
      "Incorporar beneficios relacionados con la salud es una forma de demostrar compromiso con las personas que forman parte de tu organización. La alianza con BO Odontología permite:",
    why: [
      "Ampliar la propuesta de beneficios para tus trabajadores.",
      "Contribuir al bienestar y cuidado de su salud.",
      "Incorporar un beneficio extensible a un familiar.",
      "Fortalecer la percepción de preocupación y compromiso de la empresa.",
      "Ofrecer una alternativa de bienestar sin asumir directamente el costo de los tratamientos.",
    ],
    audience:
      "Nuestro programa está dirigido a empresas, emprendimientos y organizaciones que buscan incorporar beneficios de salud para sus equipos de trabajo. Trabajamos con organizaciones de distintos tamaños, adaptando las condiciones de cada alianza a sus características y necesidades.",
  },
  behind: [
    "BO nace de una visión personal de la odontología: una práctica donde el conocimiento clínico, la sensibilidad estética y la atención a los detalles se encuentran.",
    "Como cirujano dentista, me interesa desarrollar una odontología que considere a cada paciente de manera integral, entendiendo sus necesidades y buscando soluciones que equilibren salud, función y estética.",
    "BO representa esa forma de trabajar y el compromiso de construir una experiencia de atención cercana, personalizada y en constante desarrollo.",
  ],
  notes: [
    {
      title: "¿Qué es la caries?",
      paragraphs: [
        "La caries es una enfermedad que afecta los tejidos del diente y se produce cuando los ácidos generados por las bacterias de la placa bacteriana dañan progresivamente su estructura. Puede comenzar sin causar molestias, por lo que la prevención y los controles periódicos son fundamentales para detectarla a tiempo.",
      ],
    },
    {
      title: "¿Para qué sirve el flúor?",
      paragraphs: [
        "El flúor cumple un papel fundamental en la prevención de las caries. Ayuda a fortalecer el esmalte dental, favorece la reparación de lesiones iniciales y aumenta la resistencia de los dientes frente a los ácidos que pueden dañarlos. Su uso regular y adecuado contribuye a mantener una sonrisa sana y protegida.",
      ],
    },
    {
      title: "¿Qué es la gingivitis?",
      paragraphs: [
        "Es la inflamación de las encías, generalmente causada por la acumulación de placa bacteriana. Puede manifestarse con enrojecimiento, hinchazón y sangrado durante el cepillado. Detectarla y tratarla a tiempo permite evitar que evolucione hacia una enfermedad periodontal más avanzada.",
      ],
    },
    {
      title: "Mal aliento",
      paragraphs: [
        "La halitosis, conocida comúnmente como mal aliento, puede tener distintos orígenes. En muchos casos se relaciona con la acumulación de bacterias en la lengua, enfermedades de las encías, caries o una higiene oral insuficiente. Identificar su causa es fundamental para tratarla adecuadamente.",
      ],
    },
    {
      title: "Enfermedad periodontal",
      paragraphs: [
        "La enfermedad periodontal es una condición que compromete los tejidos que mantienen los dientes en su lugar, como las encías y el hueso que los sostiene.",
        "Puede avanzar de manera silenciosa y provocar sangrado, retracción de las encías, movilidad dental y, en etapas avanzadas, pérdida de dientes. Un diagnóstico oportuno y un tratamiento adecuado son fundamentales para conservar la salud de tus encías y la estabilidad de tu sonrisa. Si notas sangrado, cambios en tus encías o movilidad dental, agenda una evaluación para conocer el estado de tu salud periodontal.",
      ],
    },
    {
      title: "Bruxismo",
      paragraphs: [
        "¿Despiertas con dolor en la mandíbula, tensión en la cara o dolores de cabeza frecuentes? Estos pueden ser algunos signos del bruxismo, un hábito involuntario que consiste en apretar o rechinar los dientes, durante el día o mientras duermes.",
        "Con el tiempo, puede provocar desgaste dental, sensibilidad, dolor en los músculos de la mandíbula, molestias al despertar e incluso dificultad para descansar adecuadamente.",
      ],
    },
    {
      title: "Prótesis removible",
      paragraphs: [
        "Las prótesis removibles permiten reemplazar uno o más dientes ausentes, ayudando a recuperar la función masticatoria, mejorar el habla y devolver la estética de la sonrisa.",
        "Se indican cuando existe pérdida parcial o total de dientes y se busca una alternativa para recuperar su función y apariencia. Se pueden retirar para su limpieza y se confeccionan de acuerdo con las necesidades y características de cada paciente, buscando una adaptación cómoda y natural.",
      ],
    },
  ],
} as const;
