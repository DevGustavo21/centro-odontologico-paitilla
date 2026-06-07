import type { Metadata } from "next";
import { Navbar, Footer, PageHeader } from "@/components/site";
import { SERVICES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Servicios | Centro Odontológico Paitilla",
  description:
    "Conoce nuestros servicios dentales: blanqueamiento, ortodoncia invisible y lingual, diseño de sonrisa, implantes, endodoncia, periodoncia y más en Panamá.",
};

export default function ServiciosPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      <PageHeader
        title="Servicios"
        breadcrumb="Servicios"
        subtitle="Tratamientos integrales realizados por especialistas en cada área de la odontología, con tecnología de vanguardia."
      />

      <section className="mx-auto max-w-[1300px] px-6 py-14">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <a
              key={service.slug}
              href={`/servicios/${service.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-dark/30 hover:shadow-md"
            >
              <div className="aspect-square overflow-hidden bg-cream">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-heading text-lg font-bold text-teal-dark transition-colors group-hover:text-accent">
                  {service.title}
                </h2>
                <p className="mt-2 flex-1 text-base leading-relaxed text-ink-soft">
                  {service.blurb}
                </p>
                <span className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-teal-dark">
                  Ver más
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
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 pb-16">
        <div className="flex flex-col items-center gap-5 rounded-[28px] bg-teal-dark px-8 py-12 text-center sm:px-12">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            ¿No sabes qué tratamiento necesitas?
          </h2>
          <p className="max-w-xl text-base text-mint/90">
            Agenda una valoración con nuestros especialistas y te ayudaremos a
            elegir el plan ideal para tu sonrisa.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/agendar-cita"
              className="rounded-full bg-mint px-6 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark"
            >
              Agendar cita
            </a>
            <a
              href="https://wa.me/50762334051?text=Estoy%20interesado"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-teal-dark"
            >
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
