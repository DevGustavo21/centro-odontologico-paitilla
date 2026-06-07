/* -------------------------------------------------------------------------- */
/*                          Datos de contenido del sitio                      */
/* -------------------------------------------------------------------------- */

export type Service = {
  slug: string;
  title: string;
  image: string;
  blurb: string;
};

export const SERVICES: Service[] = [
  {
    slug: "blanqueamiento-dental",
    title: "Blanqueamiento Dental",
    image: "/servicios/blanqueamiento.png",
    blurb:
      "Recupera el brillo natural de tus dientes con un blanqueamiento profesional, seguro y de resultados visibles.",
  },
  {
    slug: "ortodoncia-invisible",
    title: "Ortodoncia Invisible (Invisalign)",
    image: "/servicios/invisalign.png",
    blurb:
      "Alineadores transparentes y removibles para corregir tu sonrisa de forma discreta y cómoda.",
  },
  {
    slug: "ortodoncia-lingual",
    title: "Ortodoncia Lingual (Incognito)",
    image: "/servicios/lingual.png",
    blurb:
      "Brackets colocados por detrás de los dientes, totalmente ocultos a la vista durante el tratamiento.",
  },
  {
    slug: "diseno-de-sonrisa",
    title: "Diseño de Sonrisa",
    image: "/servicios/diseno-sonrisa.png",
    blurb:
      "Planificamos cada detalle de tu sonrisa para lograr una estética armónica y natural.",
  },
  {
    slug: "odontopediatria",
    title: "Odontopediatría",
    image: "/servicios/odontopediatria.png",
    blurb:
      "Cuidado dental especializado y cariñoso para los más pequeños de la casa.",
  },
  {
    slug: "rehabilitacion-oral",
    title: "Rehabilitación Oral",
    image: "/servicios/rehabilitacion.png",
    blurb:
      "Devolvemos la función y estética a tu boca mediante tratamientos integrales y personalizados.",
  },
  {
    slug: "implantes-dentales",
    title: "Implantes Dentales",
    image: "/servicios/implantes.png",
    blurb:
      "Reemplaza piezas perdidas con implantes de titanio que lucen y funcionan como dientes naturales.",
  },
  {
    slug: "cirugia-oral-maxilofacial",
    title: "Cirugía Oral y Maxilofacial",
    image: "/servicios/cirugia.png",
    blurb:
      "Procedimientos quirúrgicos avanzados con los más altos estándares de bioseguridad.",
  },
  {
    slug: "endodoncia",
    title: "Endodoncia y Urgencias 24h",
    image: "/servicios/endodoncia.png",
    blurb:
      "Tratamientos de conducto y atención de urgencias dentales disponibles las 24 horas.",
  },
  {
    slug: "periodoncia",
    title: "Periodoncia",
    image: "/servicios/periodoncia.png",
    blurb:
      "Salud, prevención y tratamiento de las encías para una base sólida de tu sonrisa.",
  },
];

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
