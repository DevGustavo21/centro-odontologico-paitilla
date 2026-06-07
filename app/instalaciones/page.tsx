import type { Metadata } from "next";
import { Navbar, Footer, PageHeader } from "@/components/site";

export const metadata: Metadata = {
  title: "Instalaciones | Centro Odontológico Paitilla",
  description:
    "Conoce nuestras instalaciones: consultorios modernos, tecnología de última generación y ambientes pensados para tu comodidad en Paitilla, Panamá.",
};

const GALLERY = [
  { src: "/instalaciones/consultorio.png", caption: "Consultorios modernos" },
  { src: "/instalaciones/procedimiento.png", caption: "Atención especializada" },
  { src: "/instalaciones/odontopediatria.png", caption: "Área de odontopediatría" },
  { src: "/instalaciones/ninos.png", caption: "Cuidado para los más pequeños" },
];

export default function InstalacionesPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      <PageHeader
        title="Nuestras Instalaciones"
        breadcrumb="Instalaciones"
        subtitle="Espacios diseñados para tu bienestar, equipados con la tecnología más avanzada y los más altos estándares de bioseguridad."
      />

      <section className="mx-auto max-w-[1300px] px-6 py-14">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-mint/40 blur-2xl" />
            <div className="absolute -bottom-5 -right-5 h-28 w-28 rounded-full bg-accent/20 blur-2xl" />
            <img
              src="/instalaciones/galeria.jpg"
              alt="Instalaciones del Centro Odontológico Paitilla"
              className="relative w-full rounded-2xl shadow-lg ring-1 ring-black/5"
              loading="eager"
            />
          </div>
          <div className="flex flex-col gap-5">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent">
              Bienvenido
            </span>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-teal-dark sm:text-4xl">
              Un espacio pensado para tu sonrisa
            </h2>
            <p className="text-base leading-relaxed text-ink-soft">
              Nuestras instalaciones combinan confort y tecnología para ofrecerte
              una experiencia dental diferente. Cada consultorio está equipado con
              instrumental de última generación que nos permite realizar desde una
              limpieza preventiva hasta los tratamientos más complejos con
              precisión y seguridad.
            </p>
            <p className="text-base leading-relaxed text-ink-soft">
              Desde que ingresas, encontrarás un ambiente cálido y relajante,
              diseñado para que te sientas cómodo en todo momento.
            </p>
            <a
              href="/agendar-cita"
              className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-teal-dark px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-darker"
            >
              Agenda tu visita
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 pb-14">
        <h2 className="mb-6 font-heading text-2xl font-bold text-teal-dark sm:text-3xl">
          Recorre nuestra clínica
        </h2>
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-teal-darker shadow-lg ring-1 ring-black/5">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/9sh4DfaS5f8"
            title="Recorrido por el Centro Odontológico Paitilla"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY.map((item) => (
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

      <Footer />
    </main>
  );
}
