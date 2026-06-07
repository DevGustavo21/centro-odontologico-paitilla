import type { Metadata } from "next";
import { Navbar, Footer } from "@/components/site";

export const metadata: Metadata = {
  title: "Sobre Nosotros | Centro Odontológico Paitilla",
  description:
    "Más de 25 años cuidando la sonrisa de los panameños. Conoce al Centro Odontológico Paitilla: especialistas, tecnología de vanguardia y atención integral bajo estrictas reglas de bioseguridad.",
};

const STATS = [
  { value: "+25", label: "Años de experiencia" },
  { value: "1990", label: "Atendiendo en Paitilla" },
  { value: "6", label: "Especialistas" },
  { value: "100%", label: "Bioseguridad" },
];

const VALUES = [
  {
    title: "Experiencia",
    description:
      "Un equipo de especialistas con vasta trayectoria en todas las áreas de la odontología.",
  },
  {
    title: "Innovación",
    description:
      "Tratamientos modernos, desde una profilaxis hasta los procedimientos más complejos.",
  },
  {
    title: "Tecnología",
    description:
      "La tecnología más avanzada disponible para un cuidado dental integral.",
  },
  {
    title: "Bioseguridad",
    description:
      "Niños y adultos atendidos bajo estrictas reglas de bioseguridad.",
  },
];

export default function SobreNosotros() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <AboutHero />
      <Story />
      <Values />
      <ExploreMore />
      <ContactCTA />
      <Footer />
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Hero                                     */
/* -------------------------------------------------------------------------- */

function AboutHero() {
  return (
    <section className="mx-auto max-w-[1300px] px-6 pt-16 pb-16">
      <div className="relative overflow-hidden rounded-[28px] bg-teal-dark">
        <div className="grid items-center gap-0 md:grid-cols-2">
          <div className="flex flex-col gap-6 p-9 md:p-14">
            <nav className="flex items-center gap-2 text-sm text-mint/80">
              <a href="/" className="transition-colors hover:text-white">
                Inicio
              </a>
              <span>/</span>
              <span className="text-white">Sobre Nosotros</span>
            </nav>

            <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
              Más de 25 años cuidando
              <br />
              tu sonrisa
            </h1>
            <p className="max-w-md text-base text-mint/90">
              Somos un grupo de especialistas dedicados a la salud bucal de las
              familias panameñas, combinando experiencia, tecnología y un trato
              cercano.
            </p>

            <dl className="mt-2 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-heading text-3xl font-bold text-mint">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs text-mint/80">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative h-full min-h-[300px]">
            <img
              src="/instalaciones/consultorio.png"
              alt="Consultorio del Centro Odontológico Paitilla"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Historia                                  */
/* -------------------------------------------------------------------------- */

function Story() {
  return (
    <section className="mx-auto max-w-[1300px] px-6 py-12">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col gap-5">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Sobre Nosotros
          </span>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-teal-dark sm:text-4xl">
            Centro Odontológico Paitilla
          </h2>
          <p className="text-lg font-medium text-teal-dark">
            Más de 25 años cuidando la sonrisa de los panameños.
          </p>
          <p className="text-base leading-relaxed text-ink-soft">
            El Centro Odontológico Paitilla está conformado por un grupo de
            especialistas en las diferentes áreas de la odontología con vasta
            experiencia al servicio de nuestros pacientes, realizando una
            práctica moderna, con calidad y una gran variedad de tratamientos
            dentales.
          </p>
          <p className="text-base leading-relaxed text-ink-soft">
            Nuestro objetivo es proporcionar una atención dental integral con la
            tecnología más avanzada disponible, desde una profilaxis dental
            hasta los tratamientos más complejos en ortodoncia, implantes
            dentales, prótesis fijas o removibles, periodoncia, cirugía oral y
            odontología cosmética con diseño de sonrisa, además de atención
            especializada para niños.
          </p>
          <p className="text-base leading-relaxed text-ink-soft">
            En el Centro Odontológico Paitilla tanto niños como adultos son
            tratados bajo estrictas reglas de bioseguridad. Experiencia,
            innovación y tecnología se unen en esta clínica para proporcionar
            todo el cuidado dental que usted y su familia necesitan.
          </p>
          <p className="text-base leading-relaxed text-ink-soft">
            Estamos ubicados en la planta baja de los Consultorios Médicos
            Paitilla desde 1990.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-teal-darker shadow-lg ring-1 ring-black/5">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/AEP02u9z0RE"
              title="Centro Odontológico Paitilla"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/instalaciones/procedimiento.png"
              alt="Atención especializada"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              loading="lazy"
            />
            <img
              src="/instalaciones/ninos.png"
              alt="Cuidado para los más pequeños"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Valores                                   */
/* -------------------------------------------------------------------------- */

function Values() {
  return (
    <section className="mx-auto max-w-[1300px] px-6 py-12">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((value) => (
          <article
            key={value.title}
            className="flex flex-col rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-teal-dark ring-1 ring-black/5">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5L20 6" />
              </svg>
            </span>
            <h3 className="mt-5 font-heading text-lg font-bold text-teal-dark">
              {value.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-ink-soft">
              {value.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                          Explora más (otras páginas)                        */
/* -------------------------------------------------------------------------- */

function ExploreMore() {
  const cards = [
    {
      title: "Nuestros Servicios",
      description:
        "Ortodoncia, implantes, diseño de sonrisa y mucho más, en un solo lugar.",
      href: "/#servicios",
      cta: "Ver servicios",
    },
    {
      title: "Nuestros Especialistas",
      description:
        "Conoce al equipo de especialistas que cuidará de tu salud bucal.",
      href: "/#equipo",
      cta: "Conocer al equipo",
    },
    {
      title: "Instalaciones",
      description:
        "Ambientes modernos y cómodos diseñados para toda la familia.",
      href: "/#instalaciones",
      cta: "Ver instalaciones",
    },
  ];

  return (
    <section className="mx-auto max-w-[1300px] px-6 py-12">
      <h2 className="font-heading text-3xl font-bold tracking-tight text-teal-dark sm:text-4xl">
        Explora más
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <a
            key={card.title}
            href={card.href}
            className="group flex flex-col rounded-2xl border border-black/10 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-dark/30 hover:shadow-md"
          >
            <h3 className="font-heading text-xl font-bold text-teal-dark">
              {card.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-ink-soft">
              {card.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-base font-medium text-accent">
              {card.cta}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 CTA Contacto                                */
/* -------------------------------------------------------------------------- */

function ContactCTA() {
  return (
    <section className="mx-auto max-w-[1300px] px-6 pb-16 pt-4">
      <div className="flex flex-col items-center gap-6 rounded-[28px] bg-teal-dark px-8 py-14 text-center">
        <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
          ¿Listo para cuidar tu sonrisa?
        </h2>
        <p className="max-w-xl text-base text-mint/90">
          Agenda tu cita en el Centro Odontológico Paitilla y déjanos cuidar de
          ti y de tu familia.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/#contacto"
            className="rounded-full bg-mint px-7 py-3.5 text-base font-medium text-teal-dark transition-colors hover:bg-mint-dark"
          >
            Agendar Cita
          </a>
          <a
            href="https://api.whatsapp.com/send?phone=50762334051&text=Quiero%20m%C3%A1s%20informaci%C3%B3n"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/30 px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-white hover:text-teal-dark"
          >
            Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
