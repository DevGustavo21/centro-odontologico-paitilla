import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar, Footer } from "@/components/site";
import { SERVICES, getServiceBySlug } from "@/lib/content";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: "Servicio no encontrado | Centro Odontológico Paitilla" };
  }
  return {
    title: `${service.title} | Centro Odontológico Paitilla`,
    description: service.blurb,
    openGraph: {
      title: `${service.title} — Centro Odontológico Paitilla`,
      description: service.blurb,
      images: [service.image],
      type: "article",
    },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const gallery = [service.image, service.gallery[0], service.gallery[1]];

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      {/* Hero del servicio */}
      <section className="mx-auto max-w-[1300px] px-6 pt-10">
        <div className="relative overflow-hidden rounded-[28px] bg-teal-dark">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-mint/20 blur-3xl" />
            <div className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          </div>

          <div className="relative px-9 py-12 md:px-14 md:py-16">
            <nav
              aria-label="Migas de pan"
              className="flex flex-wrap items-center gap-2 text-sm text-mint/80"
            >
              <a href="/" className="transition-colors hover:text-white">
                Inicio
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/servicios"
                className="transition-colors hover:text-white"
              >
                Servicios
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-white">{service.title}</span>
            </nav>

            <h1 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-mint/90 sm:text-lg">
              {service.tagline}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/agendar-cita"
                className="rounded-full bg-mint px-6 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark"
              >
                Agendar cita
              </a>
              <a
                href="https://wa.me/50762334051?text=Quiero%20informaci%C3%B3n%20sobre%20"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-teal-dark"
              >
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Introducción + beneficios */}
      <section className="mx-auto max-w-[1300px] px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="flex flex-col gap-4">
            <h2 className="font-heading text-2xl font-bold text-teal-dark sm:text-3xl">
              ¿En qué consiste?
            </h2>
            {service.intro.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="rounded-2xl border border-black/10 bg-white p-7 shadow-sm">
            <h3 className="font-heading text-lg font-bold text-teal-dark">
              Beneficios
            </h3>
            <ul className="mt-4 space-y-3">
              {service.benefits.map((benefit, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-base leading-relaxed text-ink-soft"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint/30 text-teal-dark"
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Galería de imágenes */}
      <section className="mx-auto max-w-[1300px] px-6 pb-14">
        <div className="grid gap-5 sm:grid-cols-3">
          {gallery.map((src, i) => (
            <div
              key={i}
              className="aspect-[4/3] overflow-hidden rounded-2xl bg-cream ring-1 ring-black/5"
            >
              <img
                src={src}
                alt={`${service.title} — imagen ${i + 1}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Secciones de detalle */}
      <section className="mx-auto max-w-[1300px] px-6 pb-14">
        <div className="grid gap-8 md:grid-cols-2">
          {service.sections.map((section) => (
            <div
              key={section.heading}
              className="rounded-2xl border border-black/10 bg-white p-7 shadow-sm"
            >
              <h2 className="font-heading text-xl font-bold text-teal-dark">
                {section.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-3">
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-ink-soft"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-[1300px] px-6 pb-14">
        <div className="flex flex-col items-center gap-5 rounded-[28px] bg-teal-dark px-8 py-12 text-center sm:px-12">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            ¿Listo para dar el primer paso?
          </h2>
          <p className="max-w-xl text-base text-mint/90">
            Agenda una valoración y deja que nuestros especialistas diseñen el
            tratamiento ideal para ti.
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

      {/* Otros servicios */}
      <section className="mx-auto max-w-[1300px] px-6 pb-16">
        <h2 className="mb-6 font-heading text-2xl font-bold text-teal-dark sm:text-3xl">
          Otros servicios
        </h2>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((s) => (
            <a
              key={s.slug}
              href={`/servicios/${s.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-dark/30 hover:shadow-md"
            >
              <div className="aspect-square overflow-hidden bg-cream">
                <img
                  src={s.image}
                  alt={s.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-bold text-teal-dark transition-colors group-hover:text-accent">
                  {s.title}
                </h3>
                <p className="mt-2 flex-1 text-base leading-relaxed text-ink-soft">
                  {s.blurb}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
