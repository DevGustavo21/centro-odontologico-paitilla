/* -------------------------------------------------------------------------- */
/*                          Datos de contenido del sitio                      */
/* -------------------------------------------------------------------------- */

export type ServiceSection = {
  heading: string;
  paragraphs: string[];
};

export type Service = {
  slug: string;
  title: string;
  image: string;
  blurb: string;
  tagline: string;
  intro: string[];
  benefits: string[];
  sections: ServiceSection[];
  gallery: string[];
};

const SERVICE_GALLERY = [
  "/instalaciones/procedimiento.png",
  "/instalaciones/consultorio.png",
  "/instalaciones/odontopediatria.png",
];

export const SERVICES: Service[] = [
  {
    slug: "blanqueamiento-dental",
    title: "Blanqueamiento Dental",
    image: "/servicios/blanqueamiento.png",
    blurb:
      "Recupera el brillo natural de tus dientes con un blanqueamiento profesional, seguro y de resultados visibles.",
    tagline:
      "Aclara el tono de tus dientes varios niveles en una sola visita, de forma segura y supervisada.",
    intro: [
      "El blanqueamiento dental es uno de los tratamientos estéticos más solicitados porque ofrece resultados notables en poco tiempo. Con el paso de los años, el café, el té, el vino, el tabaco y ciertos alimentos van manchando el esmalte y opacando la sonrisa.",
      "En el Centro Odontológico Paitilla realizamos blanqueamientos profesionales con geles de grado clínico y protocolos seguros que protegen tu esmalte y tus encías, logrando un blanco natural y uniforme.",
    ],
    benefits: [
      "Resultados visibles desde la primera sesión.",
      "Geles profesionales que cuidan el esmalte.",
      "Tratamiento personalizado según el tono deseado.",
      "Opción en consultorio o con férulas para casa.",
    ],
    sections: [
      {
        heading: "¿Cómo es el procedimiento?",
        paragraphs: [
          "Primero realizamos una evaluación para confirmar que tus dientes y encías estén sanos. En muchos casos recomendamos una limpieza previa para potenciar el resultado.",
          "Luego aplicamos el gel blanqueador protegiendo los tejidos blandos. En la modalidad en consultorio el efecto se acelera con luz, mientras que el sistema para casa utiliza férulas personalizadas que usas por unos días.",
        ],
      },
      {
        heading: "¿Cuánto dura el resultado?",
        paragraphs: [
          "Con los cuidados adecuados, el resultado puede mantenerse de uno a dos años. Evitar alimentos muy pigmentados y mantener buena higiene prolonga el efecto.",
          "Te entregamos recomendaciones personalizadas y, si lo deseas, un kit de mantenimiento para conservar tu sonrisa luminosa por más tiempo.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "ortodoncia-invisible",
    title: "Ortodoncia Invisible (Invisalign)",
    image: "/servicios/invisalign.png",
    blurb:
      "Alineadores transparentes y removibles para corregir tu sonrisa de forma discreta y cómoda.",
    tagline:
      "Endereza tus dientes sin brackets metálicos, con alineadores transparentes hechos a tu medida.",
    intro: [
      "La ortodoncia invisible utiliza una serie de alineadores transparentes y removibles que van moviendo los dientes de forma gradual hasta alcanzar la posición ideal. Es la alternativa preferida por adultos y jóvenes que buscan corregir su sonrisa sin que se note.",
      "Cada juego de alineadores se fabrica a la medida a partir de un escaneo digital de tu boca, lo que permite planificar todo el tratamiento desde el inicio y visualizar el resultado final.",
    ],
    benefits: [
      "Prácticamente invisibles: nadie notará que los usas.",
      "Removibles para comer y cepillarte con normalidad.",
      "Mayor comodidad, sin alambres ni brackets.",
      "Planificación digital del resultado final.",
    ],
    sections: [
      {
        heading: "¿Para quién está indicada?",
        paragraphs: [
          "Es ideal para corregir apiñamiento, espacios entre dientes, mordidas y desalineaciones leves a moderadas. Tras una valoración, nuestro ortodoncista determina si es el tratamiento adecuado para tu caso.",
        ],
      },
      {
        heading: "¿Cuánto dura el tratamiento?",
        paragraphs: [
          "La duración varía según la complejidad, pero la mayoría de los tratamientos se completan entre 6 y 18 meses. Los alineadores se cambian cada una o dos semanas y se recomienda usarlos al menos 22 horas al día.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "ortodoncia-lingual",
    title: "Ortodoncia Lingual (Incognito)",
    image: "/servicios/lingual.png",
    blurb:
      "Brackets colocados por detrás de los dientes, totalmente ocultos a la vista durante el tratamiento.",
    tagline:
      "Toda la eficacia de los brackets fijos, colocados en la cara interna de los dientes para que nadie los vea.",
    intro: [
      "La ortodoncia lingual coloca los brackets en la parte posterior de los dientes, del lado de la lengua, por lo que permanecen completamente ocultos. Es la opción perfecta para quienes desean un tratamiento fijo sin renunciar a la estética.",
      "Cada bracket se personaliza para adaptarse a la anatomía de tus dientes, ofreciendo precisión y resultados predecibles incluso en casos complejos.",
    ],
    benefits: [
      "100% invisible desde el exterior.",
      "Eficaz en casos simples y complejos.",
      "Brackets personalizados para cada diente.",
      "Ideal para profesionales y vida social activa.",
    ],
    sections: [
      {
        heading: "¿Es cómoda?",
        paragraphs: [
          "Al principio puede haber un breve período de adaptación de la lengua y la pronunciación, similar a cualquier ortodoncia. En pocos días la mayoría de los pacientes se acostumbra por completo.",
        ],
      },
      {
        heading: "Seguimiento profesional",
        paragraphs: [
          "Realizamos controles periódicos para ajustar el tratamiento y asegurar que cada movimiento dental ocurra según lo planificado, cuidando siempre la salud de tus encías y dientes.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "diseno-de-sonrisa",
    title: "Diseño de Sonrisa",
    image: "/servicios/diseno-sonrisa.png",
    blurb:
      "Planificamos cada detalle de tu sonrisa para lograr una estética armónica y natural.",
    tagline:
      "Combinamos arte y odontología para diseñar la sonrisa que siempre has querido, en armonía con tu rostro.",
    intro: [
      "El diseño de sonrisa es un tratamiento integral y personalizado en el que estudiamos la forma, el color, la proporción y la posición de tus dientes en relación con tus labios, encías y rostro para crear una sonrisa equilibrada y natural.",
      "Utilizamos planificación digital para mostrarte una previsualización del resultado antes de comenzar, de modo que tomes decisiones con total confianza.",
    ],
    benefits: [
      "Previsualización digital del resultado final.",
      "Tratamiento totalmente personalizado.",
      "Combina estética y función.",
      "Resultados naturales y armónicos.",
    ],
    sections: [
      {
        heading: "¿Qué incluye?",
        paragraphs: [
          "Según cada caso, el diseño de sonrisa puede combinar blanqueamiento, carillas, coronas, ortodoncia o tratamientos de encía. Diseñamos un plan a la medida para alcanzar tus objetivos.",
        ],
      },
      {
        heading: "Un enfoque integral",
        paragraphs: [
          "Nuestro equipo multidisciplinario trabaja en conjunto para que cada detalle —desde la salud de las encías hasta el color del esmalte— contribuya a un resultado duradero y saludable.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "odontopediatria",
    title: "Odontopediatría",
    image: "/servicios/odontopediatria.png",
    blurb:
      "Cuidado dental especializado y cariñoso para los más pequeños de la casa.",
    tagline:
      "Cuidamos la sonrisa de tus hijos en un ambiente amigable, creando experiencias positivas desde pequeños.",
    intro: [
      "La odontopediatría es la especialidad dedicada al cuidado de la salud bucal de bebés, niños y adolescentes. Nuestro objetivo es que cada visita sea una experiencia agradable, libre de miedos, que siente las bases de una buena salud dental para toda la vida.",
      "Contamos con consultorios pensados para los más pequeños y con la Dra. Elisa Oliva de Sánchez, con más de 25 años de experiencia atendiendo niños.",
    ],
    benefits: [
      "Ambiente amigable y libre de miedos.",
      "Especialista con amplia experiencia en niños.",
      "Prevención de caries desde temprana edad.",
      "Horarios flexibles que respetan la rutina escolar.",
    ],
    sections: [
      {
        heading: "¿Por qué elegir un dentista pediátrico?",
        paragraphs: [
          "Un dentista de niños está capacitado para atender a tu hijo de manera pedagógica, haciendo de la visita al dentista una experiencia positiva que le permita no tenerle miedo al odontopediatra.",
        ],
      },
      {
        heading: "Prevención desde temprano",
        paragraphs: [
          "La primera visita se recomienda alrededor del primer año de edad. Las revisiones periódicas, la aplicación de flúor y los selladores ayudan a prevenir caries y a mantener una dentición sana.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "rehabilitacion-oral",
    title: "Rehabilitación Oral",
    image: "/servicios/rehabilitacion.png",
    blurb:
      "Devolvemos la función y estética a tu boca mediante tratamientos integrales y personalizados.",
    tagline:
      "Recupera la función, la estética y el confort de tu boca con un plan de tratamiento integral.",
    intro: [
      "La rehabilitación oral se encarga de restaurar la salud, función y estética de tu boca cuando existen múltiples dientes dañados, desgastados o perdidos. Combina distintas especialidades para devolverte una mordida cómoda y una sonrisa completa.",
      "Realizamos un diagnóstico detallado de tu oclusión, dientes y encías para diseñar un plan a la medida que resuelva cada necesidad de forma ordenada.",
    ],
    benefits: [
      "Recuperación de la función masticatoria.",
      "Mejora estética integral de la sonrisa.",
      "Tratamientos coordinados entre especialistas.",
      "Soluciones duraderas y personalizadas.",
    ],
    sections: [
      {
        heading: "¿Qué tratamientos incluye?",
        paragraphs: [
          "Puede combinar coronas, puentes, incrustaciones, implantes, prótesis y ajustes de mordida. Cada plan se adapta a la condición y los objetivos del paciente.",
        ],
      },
      {
        heading: "Atención a la oclusión",
        paragraphs: [
          "Cuidamos especialmente la forma en que tus dientes encajan al morder, ya que una oclusión equilibrada es clave para la durabilidad de los tratamientos y para evitar molestias futuras.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "implantes-dentales",
    title: "Implantes Dentales",
    image: "/servicios/implantes.png",
    blurb:
      "Reemplaza piezas perdidas con implantes de titanio que lucen y funcionan como dientes naturales.",
    tagline:
      "La solución más estable y natural para reemplazar dientes perdidos, sin afectar los dientes vecinos.",
    intro: [
      "Los implantes dentales son pequeños tornillos de titanio que se integran al hueso y sustituyen la raíz del diente perdido. Sobre ellos se coloca una corona, puente o prótesis que luce y funciona como un diente natural.",
      "Son la alternativa más recomendada para recuperar piezas perdidas porque preservan el hueso, no dañan los dientes adyacentes y ofrecen gran estabilidad y confort.",
    ],
    benefits: [
      "Aspecto y función de un diente natural.",
      "No daña los dientes vecinos.",
      "Preserva el hueso y previene su pérdida.",
      "Solución fija y de larga duración.",
    ],
    sections: [
      {
        heading: "¿Cómo es el proceso?",
        paragraphs: [
          "Tras una evaluación con estudios de imagen, colocamos el implante mediante un procedimiento mínimamente invasivo. Luego se da un período de integración con el hueso y, finalmente, se coloca la corona definitiva.",
        ],
      },
      {
        heading: "Tecnología y planificación",
        paragraphs: [
          "Planificamos cada implante con precisión para garantizar la mejor posición, estética y función, siguiendo los más altos estándares de bioseguridad.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "cirugia-oral-maxilofacial",
    title: "Cirugía Oral y Maxilofacial",
    image: "/servicios/cirugia.png",
    blurb:
      "Procedimientos quirúrgicos avanzados con los más altos estándares de bioseguridad.",
    tagline:
      "Procedimientos quirúrgicos de la boca y los maxilares, realizados con seguridad y precisión.",
    intro: [
      "La cirugía oral y maxilofacial abarca procedimientos quirúrgicos relacionados con los dientes, la boca, los maxilares y las estructuras faciales. Desde la extracción de muelas del juicio hasta cirugías más complejas, nuestro equipo actúa con la máxima precisión y cuidado.",
      "Trabajamos con protocolos rigurosos de bioseguridad y técnicas modernas para que tu procedimiento sea seguro y tu recuperación lo más cómoda posible.",
    ],
    benefits: [
      "Extracción segura de muelas del juicio.",
      "Cirugías de implantes y de hueso.",
      "Altos estándares de bioseguridad.",
      "Acompañamiento en todo el postoperatorio.",
    ],
    sections: [
      {
        heading: "Procedimientos frecuentes",
        paragraphs: [
          "Realizamos extracciones simples y quirúrgicas, exposición de dientes retenidos, injertos óseos, frenillos y otros procedimientos necesarios para preparar o complementar otros tratamientos.",
        ],
      },
      {
        heading: "Tu seguridad es primero",
        paragraphs: [
          "Antes de cualquier cirugía realizamos una evaluación completa y te explicamos cada paso, los cuidados previos y las indicaciones para una recuperación rápida y sin complicaciones.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "endodoncia",
    title: "Endodoncia y Urgencias 24h",
    image: "/servicios/endodoncia.png",
    blurb:
      "Tratamientos de conducto y atención de urgencias dentales disponibles las 24 horas.",
    tagline:
      "Salvamos tu diente y aliviamos el dolor con tratamientos de conducto y atención de urgencias las 24 horas.",
    intro: [
      "La endodoncia, o tratamiento de conducto, está indicada cuando la pulpa del diente se inflama o infecta. Lejos de ser un procedimiento temido, hoy es preciso y cómodo, y permite conservar el diente natural evitando su extracción.",
      "Además, ofrecemos un servicio de urgencias dentales disponible las 24 horas para atenderte cuando un dolor intenso, un golpe o una infección no pueden esperar.",
    ],
    benefits: [
      "Alivio del dolor de forma inmediata.",
      "Conserva tu diente natural.",
      "Tecnología de magnificación e instrumentación rotatoria.",
      "Atención de urgencias disponible 24 horas.",
    ],
    sections: [
      {
        heading: "¿Cuándo necesito una endodoncia?",
        paragraphs: [
          "Si sientes dolor al masticar, sensibilidad prolongada al frío o calor, o notas oscurecimiento de un diente, es momento de una valoración. Actuar a tiempo aumenta las probabilidades de salvar la pieza.",
        ],
      },
      {
        heading: "Urgencias dentales 24 horas",
        paragraphs: [
          "Las emergencias no avisan. Si tienes un dolor intenso, una fractura o la pérdida de una pieza, escríbenos por WhatsApp o llámanos: nuestro equipo está preparado para brindarte atención lo antes posible.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
  {
    slug: "periodoncia",
    title: "Periodoncia",
    image: "/servicios/periodoncia.png",
    blurb:
      "Salud, prevención y tratamiento de las encías para una base sólida de tu sonrisa.",
    tagline:
      "Cuidamos la salud de tus encías y del hueso que sostiene tus dientes, la base de una sonrisa sana.",
    intro: [
      "La periodoncia es la especialidad encargada de la salud de las encías y de los tejidos que soportan los dientes. La enfermedad periodontal, si no se trata, puede provocar sangrado, retracción de encías e incluso la pérdida de dientes.",
      "Con una evaluación a tiempo y tratamientos adecuados, prevenimos y controlamos estas afecciones para que tu sonrisa tenga una base firme y saludable.",
    ],
    benefits: [
      "Tratamiento del sangrado y la inflamación.",
      "Prevención de la pérdida de dientes.",
      "Limpiezas profundas y mantenimiento periodontal.",
      "Cuidado especializado de las encías.",
    ],
    sections: [
      {
        heading: "Señales de alerta",
        paragraphs: [
          "El sangrado al cepillarte, el mal aliento persistente, las encías enrojecidas o retraídas y la movilidad dental son signos de enfermedad periodontal que conviene atender cuanto antes.",
        ],
      },
      {
        heading: "Prevención y mantenimiento",
        paragraphs: [
          "Una buena higiene en casa, sumada a limpiezas profesionales periódicas, es la mejor forma de mantener tus encías sanas. Diseñamos un plan de mantenimiento según tus necesidades.",
        ],
      },
    ],
    gallery: SERVICE_GALLERY,
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export type TeamSection = {
  heading: string;
  paragraphs: string[];
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  tagline: string;
  studies: string[];
  video?: string;
  sections?: TeamSection[];
};

export const TEAM: TeamMember[] = [
  {
    slug: "dr-felipe-magh-kwai-ben",
    name: "Dr. Felipe E. Magh Kwai Ben",
    role: "Especialista en Periodoncia",
    photo: "/team/felipe.png",
    tagline: "Odontólogo con más de 25 años de experiencia.",
    studies: [
      "Universidad Estatal de Campinas, São Paulo – Brasil.",
      "Cirujano Dental.",
      "Post Grado en Cirugía.",
      "Especialista en Periodoncia.",
    ],
  },
  {
    slug: "dr-diego-wong",
    name: "Dr. Diego F. Wong",
    role: "Ortodoncista en Panamá",
    photo: "/team/diego.png",
    tagline: "Más de 30 años al servicio de la Odontología en Panamá.",
    studies: [
      "Universidad Autónoma de Guadalajara – Cirujano Dentista.",
      "Universidad Nacional Autónoma de México – Post Grado en Ortodoncia.",
    ],
  },
  {
    slug: "dr-daniel-wong",
    name: "Dr. Daniel E. Wong",
    role: "Odontología Cosmética",
    photo: "/team/daniel.png",
    tagline:
      "Con más de 30 años de experiencia en rehabilitación dental, implantes dentales en adultos y odontología estética.",
    studies: [
      "Universidad Autónoma de Guadalajara – Cirujano Dental, México.",
      "Centro de Investigación y Especialización en Rehabilitación Oral – Post Grado en Rehabilitación Oral y Oclusión, D.F., México.",
    ],
  },
  {
    slug: "dra-elisa-oliva-sanchez",
    name: "Dra. Elisa Oliva de Sánchez",
    role: "Odontopediatra en Panamá",
    photo: "/team/elisa.png",
    tagline: "Dentista de niños con más de 25 años de experiencia en Panamá.",
    video: "xB__L6O2xS0",
    studies: [
      "Universidad de Panamá – Cirujano Oral.",
      "Medical College of Georgia – Post Grado en Pediatric Dentistry.",
    ],
    sections: [
      {
        heading: "¿Por qué elegir un dentista pediátrico?",
        paragraphs: [
          "Un dentista de niños es un especialista que se encarga de atender a tu hijo de manera pedagógica, haciendo de la visita al dentista una experiencia que le permita no tenerle miedo al odontopediatra. En nuestro centro contamos con la Doctora Elisa Oliva de Sánchez, quien tiene más de 25 años de experiencia atendiendo niños.",
        ],
      },
      {
        heading: "¿Cómo programar sus citas de Odontopediatría en Panamá?",
        paragraphs: [
          "En nuestro centro contamos con consultorios solo para niños, lo que nos permite tener una planificación para atender a su hijo en un horario que se acople a su conveniencia.",
          "Tratamos de no afectar el horario escolar para que el niño no se ausente de la escuela; sin embargo, es nuestra prioridad atenderle en las horas que más se adapten a sus rutinas.",
        ],
      },
    ],
  },
  {
    slug: "dr-bernardo-lukowiecki",
    name: "Dr. Bernardo Lukowiecki",
    role: "Diseño de Sonrisa en Panamá",
    photo: "/team/bernardo.png",
    tagline: "Más de 25 años al servicio de la Odontología.",
    studies: [
      "Universidad del Bosque – Odontología General, Bogotá, Colombia.",
      "Pontificia Universidad Javeriana – Post Grado en Rehabilitación Oral.",
    ],
  },
  {
    slug: "dr-moises-lukowiecki",
    name: "Dr. Moisés Lukowiecki",
    role: "Urgencias Dentales 24 Horas",
    photo: "/team/moises.png",
    tagline: "Más de 20 años de experiencia al servicio de la Odontología.",
    studies: [
      "Colegio Odontológico Colombiano – Título de Odontólogo.",
      "Universidad Santo Tomás (Federación Odontológica Colombiana) – Especialista en Endodoncia y Trauma.",
      "Miembro activo de la Asociación Odontológica Panameña.",
      "Miembro de la Asociación Panameña de Endodoncia.",
    ],
  },
];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM.find((member) => member.slug === slug);
}

export type BlogPost = {
  slug: string;
  title: string;
  image: string;
  date: string;
  readingTime: string;
  category: string;
  excerpt: string;
  body: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "dentista-en-panama-paitilla",
    title: "Dentista en Panamá cerca de ti | Ubicados en Paitilla",
    image: "/blog/post1.png",
    date: "13 de mayo, 2026",
    readingTime: "4 min de lectura",
    category: "Consejos",
    excerpt:
      "Encontrar un dentista de confianza cerca de casa marca la diferencia. Te contamos por qué nuestra ubicación en Paitilla facilita tu cuidado dental.",
    body: [
      "Contar con un dentista cercano y de confianza es clave para mantener una buena salud bucal a largo plazo. En el Centro Odontológico Paitilla estamos ubicados estratégicamente en el corazón de la ciudad, lo que facilita que puedas acudir a tus citas sin complicaciones.",
      "Nuestro equipo de especialistas abarca todas las áreas de la odontología: desde una limpieza preventiva hasta tratamientos complejos de ortodoncia, implantes y rehabilitación oral. Todo en un mismo lugar, con tecnología de vanguardia.",
      "Si buscas un dentista en Panamá cerca de ti, agenda una valoración. Te explicaremos cada paso del tratamiento y diseñaremos un plan a la medida de tus necesidades.",
    ],
  },
  {
    slug: "urgencias-dentales-24-horas-panama",
    title: "Urgencias Dentales 24 Horas en Panamá | Abierto Ahora",
    image: "/blog/post2.png",
    date: "13 de mayo, 2026",
    readingTime: "3 min de lectura",
    category: "Urgencias",
    excerpt:
      "Un dolor dental no avisa. Conoce nuestro servicio de urgencias dentales disponible las 24 horas para atenderte cuando más lo necesitas.",
    body: [
      "Las emergencias dentales pueden presentarse en cualquier momento: un dolor intenso, un golpe, una fractura o la pérdida de una pieza. En estos casos, la atención rápida es fundamental para evitar complicaciones.",
      "Por eso ofrecemos un servicio de urgencias dentales disponible las 24 horas. Nuestro equipo está preparado para brindarte alivio inmediato y resolver el problema con seguridad.",
      "Si estás atravesando una emergencia, escríbenos por WhatsApp o llámanos. Te atenderemos lo antes posible.",
    ],
  },
  {
    slug: "emergencia-dental-panama-atencion-inmediata",
    title: "Emergencia Dental en Panamá | Atención Inmediata",
    image: "/blog/post3.png",
    date: "13 de mayo, 2026",
    readingTime: "3 min de lectura",
    category: "Urgencias",
    excerpt:
      "Te explicamos qué hacer ante una emergencia dental y cómo nuestro equipo te brinda atención inmediata para proteger tu sonrisa.",
    body: [
      "Saber cómo actuar ante una emergencia dental puede salvar tu pieza dental. Ante un diente avulsionado, por ejemplo, los primeros minutos son decisivos para una posible reimplantación.",
      "Nuestro centro cuenta con profesionales y equipamiento para ofrecerte atención inmediata, controlar el dolor y estabilizar la situación cuanto antes.",
      "No esperes a que el problema empeore. Contáctanos y te indicaremos los pasos a seguir mientras llegas a la clínica.",
    ],
  },
  {
    slug: "especialistas-endodoncia-panama",
    title: "Especialistas en Endodoncia en Panamá | Tratamiento de Conducto",
    image: "/blog/post4.png",
    date: "13 de mayo, 2026",
    readingTime: "5 min de lectura",
    category: "Tratamientos",
    excerpt:
      "El tratamiento de conducto permite salvar dientes que de otro modo se perderían. Conoce cómo lo realizan nuestros especialistas.",
    body: [
      "La endodoncia, o tratamiento de conducto, está indicada cuando la pulpa del diente se inflama o infecta. Lejos de ser un procedimiento temido, hoy es un tratamiento preciso y cómodo que permite conservar el diente natural.",
      "Nuestros especialistas utilizan tecnología de magnificación e instrumentación rotatoria para realizar tratamientos eficaces y con mínima molestia.",
      "Si sientes dolor al masticar, sensibilidad prolongada al frío o calor, o notas oscurecimiento de un diente, agenda una valoración cuanto antes.",
    ],
  },
  {
    slug: "mejor-dentista-en-panama",
    title: "Mejor Dentista en Panamá | Atención de Excelencia",
    image: "/blog/post5.png",
    date: "13 de mayo, 2026",
    readingTime: "4 min de lectura",
    category: "Consejos",
    excerpt:
      "¿Cómo elegir al mejor dentista para ti y tu familia? Estos son los factores que debes considerar al tomar la decisión.",
    body: [
      "Elegir al mejor dentista no se trata solo de cercanía o precio, sino de experiencia, especialización y la confianza que te transmite el equipo profesional.",
      "En el Centro Odontológico Paitilla reunimos a especialistas en cada área de la odontología, trabajando de forma coordinada para ofrecerte un tratamiento integral y resultados duraderos.",
      "Te invitamos a conocernos. Agenda tu primera cita y descubre por qué cientos de pacientes confían en nosotros para el cuidado de su sonrisa.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
