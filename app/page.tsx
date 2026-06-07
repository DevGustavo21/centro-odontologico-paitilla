"use client";

import { useRef, useState } from "react";
import { Navbar, Footer } from "@/components/site";
import { TEAM } from "@/lib/content";

/* -------------------------------------------------------------------------- */
/*                                    Data                                     */
/* -------------------------------------------------------------------------- */

const SERVICES = [
  {
    title: "Ortodoncia",
    description: "Corrige tu mordida con tecnología avanzada.",
    icon: IconAlign,
    slug: "ortodoncia-invisible",
  },
  {
    title: "Implantes Dentales",
    description: "Recupera tu sonrisa de forma permanente.",
    icon: IconImplant,
    slug: "implantes-dentales",
  },
  {
    title: "Diseño de Sonrisa",
    description: "Transforma tu estética dental.",
    icon: IconSmile,
    slug: "diseno-de-sonrisa",
  },
  {
    title: "Odontopediatría",
    description: "Cuidado especializado para niños.",
    icon: IconChild,
    slug: "odontopediatria",
  },
  {
    title: "Periodoncia",
    description: "Salud y tratamiento de encías.",
    icon: IconShield,
    slug: "periodoncia",
  },
  {
    title: "Odontología Cosmética",
    description: "Blanqueamiento y carillas.",
    icon: IconSparkle,
    slug: "blanqueamiento-dental",
  },
];

const FACILITIES = [
  { src: "/instalaciones/consultorio.png", caption: "Consultorios modernos" },
  { src: "/instalaciones/procedimiento.png", caption: "Atención especializada" },
  { src: "/instalaciones/odontopediatria.png", caption: "Área de odontopediatría" },
  { src: "/instalaciones/ninos.png", caption: "Cuidado para los más pequeños" },
];

const TESTIMONIALS = [
  {
    quote:
      "Un equipo increíblemente profesional y amable. Me explicaron todo el proceso con paciencia. ¡Quedé encantada!",
    author: "María G.",
  },
  {
    quote:
      "El Dr. Lukowiecki es excelente. Muy recomendado para diseño de sonrisa, los resultados hablan solos.",
    author: "Carlos R.",
  },
  {
    quote:
      "Desde la recepcionista hasta el especialista, todo fue perfecto. Ya no le tengo miedo al dentista.",
    author: "Ana P.",
  },
  {
    quote:
      "Llevé a mi hija a su primera cita y la trataron con muchísimo cariño. Volveremos sin duda.",
    author: "Lucía M.",
  },
];

/* -------------------------------------------------------------------------- */
/*                                    Page                                     */
/* -------------------------------------------------------------------------- */

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Experience />
      <Testimonials />
      <Team />
      <CallToAction />
      <Contact />
      <Footer />
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Hero                                     */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section className="mx-auto max-w-[1300px] px-6 pt-16 pb-16">
      <div className="relative overflow-hidden rounded-[28px] bg-teal-dark">
        {/* Elementos decorativos del fondo */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Glows suaves */}
          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-mint/20 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -right-10 top-1/4 h-56 w-56 rounded-full bg-mint/10 blur-3xl" />
          {/* Anillos concéntricos */}
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
          {/* Patrón de puntos */}
          <svg
            className="absolute right-8 bottom-8 h-28 w-28 text-white/10"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <defs>
              <pattern id="heroDots" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="2" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#heroDots)" />
          </svg>
          {/* Icono de diente translúcido */}
          <svg
            className="absolute left-6 bottom-4 h-24 w-24 text-white/5"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2c-2 0-3 1-4.5 1S5 2 4 3.5 3 8 4 12s1.5 8 3 8 1.5-4 2.5-4 1 4 2.5 4 2-4 3-8 1-7 0-8.5S15 3 13.5 3 14 2 12 2z" />
          </svg>
        </div>

        <div className="relative grid items-stretch gap-0 md:grid-cols-2">
          <div className="flex flex-col justify-center gap-6 p-9 md:p-14">
            <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Tu Sonrisa,
              <br />
              Nuestra Especialidad
            </h1>
            <p className="max-w-md text-base text-mint/90">
              Odontología moderna con los mejores especialistas en Panamá.
            </p>
            <a
              href="/agendar-cita"
              className="w-fit rounded-full bg-mint px-6 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark"
            >
              Agendar Cita Hoy
            </a>
          </div>

          <div className="relative min-h-[360px] md:min-h-[460px]">
            <img
              src="/hero.png"
              alt="Especialista dental sonriendo"
              className="absolute inset-0 h-full w-full object-contain object-bottom"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Sobre Nosotros                               */
/* -------------------------------------------------------------------------- */

const ABOUT_HIGHLIGHTS = [
  "Especialistas certificados",
  "Tecnología de vanguardia",
  "Atención dental integral",
  "Cuidado para toda la familia",
];

function About() {
  return (
    <section id="nosotros" className="mx-auto max-w-[1300px] px-6 py-12">
      <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div className="relative order-2 md:order-1">
          <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-mint/40 blur-2xl" />
          <div className="absolute -bottom-5 -right-5 h-28 w-28 rounded-full bg-accent/20 blur-2xl" />
          <img
            src="/instalaciones/consultorio.png"
            alt="Consultorio del Centro Odontológico Paitilla"
            className="relative w-full rounded-2xl shadow-lg ring-1 ring-black/5"
            loading="lazy"
          />
        </div>

        <div className="order-1 flex flex-col gap-5 md:order-2">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Sobre Nosotros
          </span>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-teal-dark sm:text-4xl">
            Clínica Dental Centro Odontológico Paitilla
          </h2>
          <p className="text-base leading-relaxed text-ink-soft">
            Centro Odontológico Paitilla está conformado por un grupo de
            especialistas en las diferentes áreas de la odontología con vasta
            experiencia al servicio de nuestros pacientes, realizando una
            práctica moderna, con calidad y una gran variedad de tratamientos
            dentales.
          </p>
          <p className="text-base leading-relaxed text-ink-soft">
            Nuestro objetivo es proporcionar una atención dental integral con la
            tecnología más avanzada disponible, desde una profilaxis dental hasta
            los tratamientos más complejos en ortodoncia, implantes dentales,
            prótesis fijas o removibles, periodoncia, cirugía oral y odontología
            cosmética con diseño de sonrisa, además de atención especializada
            para niños.
          </p>

          <ul className="mt-1 grid gap-3 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint/30 text-teal-dark">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5L20 6" />
                  </svg>
                </span>
                <span className="text-base text-teal-dark">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="/sobre-nosotros"
            className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-teal-dark/30 px-5 py-2.5 text-sm font-medium text-teal-dark transition-colors hover:bg-teal-dark hover:text-white"
          >
            Conocer más
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Services                                   */
/* -------------------------------------------------------------------------- */

function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-[1300px] px-6 py-12">
      <h2 className="font-heading text-3xl font-bold tracking-tight text-teal-dark sm:text-4xl">
        Servicios
      </h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <a
              key={service.title}
              href={`/servicios/${service.slug}`}
              className="group flex flex-col rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-dark/30 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-cream text-teal-dark ring-1 ring-black/5">
                  <Icon />
                </span>
                <ArrowUpRight />
              </div>
              <h3 className="mt-12 font-heading text-lg font-bold text-teal-dark transition-colors group-hover:text-accent">
                {service.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink-soft">
                {service.description}
              </p>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function ArrowUpRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-teal-dark/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                          Experience / Instalaciones                         */
/* -------------------------------------------------------------------------- */

function Experience() {
  return (
    <section id="instalaciones" className="mx-auto max-w-[1300px] px-6 py-12">
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-teal-dark sm:text-4xl">
          Camina hacia una nueva
          <br />
          experiencia dental
        </h2>
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-md text-base leading-relaxed text-ink-soft">
            Ambientes relajantes, tecnología de última generación y atención al
            detalle pensada para que te sientas cómodo desde el primer momento.
          </p>
          <a
            href="/agendar-cita"
            className="rounded-full border border-teal-dark/30 px-5 py-2.5 text-sm font-medium text-teal-dark transition-colors hover:bg-teal-dark hover:text-white"
          >
            Agendar cita
          </a>
        </div>
      </div>

      <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-2xl bg-teal-darker">
        <video
          className="h-full w-full object-cover"
          src="/videomovil.mp4"
          controls
          playsInline
          preload="metadata"
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FACILITIES.map((item) => (
          <figure key={item.src} className="group flex flex-col">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-cream">
              <img
                src={item.src}
                alt={item.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-base font-medium text-teal-dark">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Testimonials                                 */
/* -------------------------------------------------------------------------- */

function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="blog" className="bg-teal-dark py-16">
      <div className="mx-auto max-w-[1300px] px-6">
        <div className="flex items-start justify-between gap-6">
          <h2 className="max-w-md font-heading text-2xl font-bold leading-snug text-white sm:text-3xl">
            Por qué nuestros pacientes
            <br className="hidden sm:block" /> siempre sonríen
          </h2>
          <div className="flex shrink-0 items-center gap-3">
            <RoundArrow dir="left" onClick={() => scrollBy(-1)} />
            <RoundArrow dir="right" onClick={() => scrollBy(1)} />
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.author}
              className="flex w-[300px] shrink-0 snap-start flex-col gap-4 rounded-2xl bg-cream p-6"
            >
              <Stars />
              <blockquote className="text-base leading-relaxed text-teal-dark">
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto pt-2 text-base font-semibold text-teal-dark">
                {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoundArrow({
  dir,
  onClick,
}: {
  dir: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Anterior" : "Siguiente"}
      className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white/80 transition-colors hover:bg-white hover:text-teal-dark"
    >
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
        className={dir === "left" ? "rotate-180" : ""}
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#E0A92E" aria-hidden="true">
          <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" />
        </svg>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Team                                     */
/* -------------------------------------------------------------------------- */

function Team() {
  return (
    <section id="equipo" className="mx-auto max-w-[1300px] px-6 py-16">
      <h2 className="font-heading text-3xl font-bold tracking-tight text-teal-dark sm:text-4xl">
        Nuestro Equipo
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((member) => (
          <a
            key={member.slug}
            href={`/equipo/${member.slug}`}
            className="group flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#D1E8F0]">
              <img
                src={member.photo}
                alt={member.name}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <h3 className="mt-4 font-heading text-base font-bold text-teal-dark transition-colors group-hover:text-accent">
              {member.name}
            </h3>
            <p className="mt-1 text-base text-ink-soft">{member.role}</p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent opacity-0 transition-opacity group-hover:opacity-100">
              Ver perfil
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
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
/*                               Call To Action                               */
/* -------------------------------------------------------------------------- */

function CallToAction() {
  return (
    <section className="mx-auto max-w-[1300px] px-6 py-12">
      <div className="relative overflow-hidden rounded-[28px] bg-teal-dark px-8 py-14 text-center sm:px-12 md:py-20">
        <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-mint/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -right-8 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative mx-auto max-w-2xl">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-mint">
            Tu salud bucal es primero
          </span>
          <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            ¿Listo para transformar tu sonrisa?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mint/90 sm:text-lg">
            Agenda tu cita hoy y déjate atender por los mejores especialistas en
            Panamá. Estamos aquí para cuidar de ti y de toda tu familia.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/agendar-cita"
              className="w-full rounded-full bg-mint px-8 py-3.5 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark sm:w-auto"
            >
              Agendar Cita
            </a>
            <a
              href="https://wa.me/50762334051?text=Quiero%20agendar%20una%20cita"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-teal-dark sm:w-auto"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.005zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Contact                                    */
/* -------------------------------------------------------------------------- */

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contacto" className="bg-teal-dark py-16">
      <div className="mx-auto max-w-[1300px] px-6">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Encuéntranos en el corazón
            <br />
            de Paitilla
          </h2>
          <p className="text-base leading-relaxed text-mint/90">
            Pasa a visitarnos o reserva tu cita más abajo. Estaremos encantados
            de recibirte y mostrarte nuestras instalaciones.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <iframe
              title="Ubicación Centro Odontológico Paitilla"
              src="https://www.google.com/maps?q=Avenida+Balboa+y+Calle+53,+Marbella,+Panama&output=embed"
              className="h-full min-h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="flex flex-col gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nombre" name="nombre" placeholder="Tu nombre" />
              <Field label="Apellido" name="apellido" placeholder="Tu apellido" />
            </div>
            <Field label="Correo" name="correo" type="email" placeholder="tucorreo@ejemplo.com" />
            <Field label="Teléfono" name="telefono" type="tel" placeholder="+507 0000-0000" />
            <Field label="Fecha preferida" name="fecha" type="date" />
            <div>
              <label htmlFor="mensaje" className="mb-1.5 block text-xs font-medium text-mint/90">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={4}
                placeholder="Déjanos un mensaje"
                className="w-full rounded-lg border border-white/20 bg-teal-soft px-4 py-3 text-base text-white placeholder:text-white/55 focus:border-mint focus:outline-none focus:ring-1 focus:ring-mint"
              />
            </div>
            <button
              type="submit"
              className="mt-1 w-fit rounded-full bg-mint px-7 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark"
            >
              Enviar Mensaje
            </button>
            {submitted && (
              <p className="text-base font-medium text-mint">
                ¡Gracias! Te contactaremos para confirmar tu cita.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs font-medium text-mint/90">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-white/20 bg-teal-soft px-4 py-3 text-base text-white placeholder:text-white/55 [color-scheme:dark] focus:border-mint focus:outline-none focus:ring-1 focus:ring-mint"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Service Icons                                */
/* -------------------------------------------------------------------------- */

const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// Contorno de diente reutilizable para los servicios basados en diente.
const TOOTH_D =
  "M7.4 2.6C5.2 2.6 3.4 4.4 3.4 6.7c0 1.1.2 2.2.5 3.3.4 1.6.6 3.1.9 4.7.3 1.6.5 3.2.8 4.7.2 1 .8 1.9 1.6 1.9.9 0 1.3-.9 1.5-1.9.3-1.3.5-2.7.8-4.1.2-.9.6-1.5 1.1-1.5s.9.6 1.1 1.5c.3 1.4.5 2.8.8 4.1.2 1 .6 1.9 1.5 1.9.8 0 1.4-.9 1.6-1.9.3-1.5.5-3.1.8-4.7.3-1.6.5-3.1.9-4.7.3-1.1.5-2.2.5-3.3 0-2.3-1.8-4.1-4-4.1-1.6 0-3 1-4.6 1s-3-1-4.6-1z";

// Ortodoncia: brackets sobre un alambre (frenillos)
function IconAlign() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d="M3.5 12h17" />
      <rect x="5" y="9.8" width="3" height="4.4" rx="1" />
      <rect x="10.5" y="9.8" width="3" height="4.4" rx="1" />
      <rect x="16" y="9.8" width="3" height="4.4" rx="1" />
    </svg>
  );
}

// Implantes: corona sobre tornillo roscado
function IconImplant() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d="M8.8 9.4c-.5-.9-.8-1.9-.8-2.9C8 4.6 9.8 3.4 12 3.4s4 1.2 4 3.1c0 1-.3 2-.8 2.9z" />
      <path d="M9.6 12h4.8M10.2 14.6h3.6M10.9 17.2h2.2M12 19.4V21" />
    </svg>
  );
}

// Diseño de Sonrisa: sonrisa con dientes
function IconSmile() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d="M4 9c0 4.6 3.6 8 8 8s8-3.4 8-8" />
      <path d="M4 9h16" />
      <path d="M8 9v3.6M12 9v4M16 9v3.6" />
    </svg>
  );
}

// Odontopediatría: diente con carita
function IconChild() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d={TOOTH_D} />
      <circle cx="9.6" cy="7" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.4" cy="7" r="0.9" fill="currentColor" stroke="none" />
      <path d="M9.8 9.2c1.3 1 3.1 1 4.4 0" />
    </svg>
  );
}

// Periodoncia: diente con línea de encía
function IconShield() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d={TOOTH_D} />
      <path d="M5 10c2.3 1.3 11.7 1.3 14 0" />
    </svg>
  );
}

// Odontología cosmética: diente con brillo (blanqueamiento)
function IconSparkle() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d={TOOTH_D} />
      <path
        d="M18.4 2l.55 1.55L20.5 4.1l-1.55.55L18.4 6.2l-.55-1.55L16.3 4.1l1.55-.55z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}
