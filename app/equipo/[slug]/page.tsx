import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar, Footer } from "@/components/site";
import { TEAM, getTeamMemberBySlug } from "@/lib/content";

export function generateStaticParams() {
  return TEAM.map((member) => ({ slug: member.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const member = getTeamMemberBySlug(params.slug);
  if (!member) {
    return { title: "Especialista no encontrado | Centro Odontológico Paitilla" };
  }
  return {
    title: `${member.name} | ${member.role} | Centro Odontológico Paitilla`,
    description: `${member.name}, ${member.role}. ${member.tagline}`,
    openGraph: {
      title: `${member.name} — ${member.role}`,
      description: member.tagline,
      images: [member.photo],
      type: "profile",
    },
  };
}

export default function TeamMemberPage({
  params,
}: {
  params: { slug: string };
}) {
  const member = getTeamMemberBySlug(params.slug);

  if (!member) {
    notFound();
  }

  const others = TEAM.filter((m) => m.slug !== member.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      <section className="mx-auto max-w-[1300px] px-6 pt-12">
        <nav
          aria-label="Migas de pan"
          className="flex items-center gap-2 text-sm text-ink-soft"
        >
          <a href="/" className="transition-colors hover:text-teal-dark">
            Inicio
          </a>
          <span aria-hidden="true">/</span>
          <a href="/equipo" className="transition-colors hover:text-teal-dark">
            Equipo
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-teal-dark">{member.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[420px_1fr] lg:items-start">
          <div className="overflow-hidden rounded-3xl bg-[#D1E8F0] ring-1 ring-black/5">
            <img
              src={member.photo}
              alt={member.name}
              className="aspect-[4/5] w-full object-cover object-top"
              loading="eager"
            />
          </div>

          <div>
            <span className="inline-block w-fit rounded-full bg-mint/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-dark">
              {member.role}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-teal-dark sm:text-4xl">
              {member.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              {member.tagline}
            </p>

            <div className="mt-8 rounded-2xl border border-black/10 bg-white p-7 shadow-sm">
              <h2 className="font-heading text-lg font-bold text-teal-dark">
                Estudios realizados
              </h2>
              <ul className="mt-4 space-y-3">
                {member.studies.map((study, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-base leading-relaxed text-ink-soft"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {study}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/agendar-cita"
                className="rounded-full bg-teal-dark px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-darker"
              >
                Agendar cita
              </a>
              <a
                href="https://wa.me/50762334051?text=Quiero%20agendar%20una%20cita"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-teal-dark/30 px-6 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-teal-dark hover:text-white"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {(member.sections || member.video) && (
        <section className="mx-auto max-w-[1300px] px-6 py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
            <div className="flex flex-col gap-8">
              {member.sections?.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-heading text-2xl font-bold text-teal-dark">
                    {section.heading}
                  </h2>
                  <div className="mt-4 flex flex-col gap-4">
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

            {member.video && (
              <div className="overflow-hidden rounded-2xl ring-1 ring-black/5">
                <iframe
                  title={`Video de ${member.name}`}
                  src={`https://www.youtube.com/embed/${member.video}`}
                  className="aspect-square w-full border-0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-[1300px] px-6 py-16">
        <h2 className="mb-6 font-heading text-2xl font-bold text-teal-dark sm:text-3xl">
          Otros especialistas
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((m) => (
            <a
              key={m.slug}
              href={`/equipo/${m.slug}`}
              className="group flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#D1E8F0]">
                <img
                  src={m.photo}
                  alt={m.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-teal-dark transition-colors group-hover:text-accent">
                {m.name}
              </h3>
              <p className="mt-1 text-base text-ink-soft">{m.role}</p>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
