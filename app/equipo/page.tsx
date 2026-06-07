import type { Metadata } from "next";
import { Navbar, Footer, PageHeader } from "@/components/site";
import { TEAM } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nuestro Equipo | Centro Odontológico Paitilla",
  description:
    "Conoce a nuestro equipo de odontólogos especialistas en periodoncia, ortodoncia, odontopediatría, diseño de sonrisa y urgencias dentales en Panamá.",
};

export default function EquipoPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      <PageHeader
        title="Nuestro Equipo"
        breadcrumb="Nuestro Equipo"
        subtitle="Un grupo de especialistas con amplia experiencia, comprometidos con brindarte una atención cálida y de excelencia."
      />

      <section className="mx-auto max-w-[1300px] px-6 py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
              <h2 className="mt-4 font-heading text-base font-bold text-teal-dark transition-colors group-hover:text-accent">
                {member.name}
              </h2>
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

      <section className="mx-auto max-w-[1300px] px-6 pb-16">
        <div className="flex flex-col items-center gap-5 rounded-[28px] bg-teal-dark px-8 py-12 text-center sm:px-12">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Estamos para ayudarte
          </h2>
          <p className="max-w-xl text-base text-mint/90">
            Agenda tu cita con el especialista que necesitas y da el primer paso
            hacia una sonrisa saludable.
          </p>
          <a
            href="/agendar-cita"
            className="rounded-full bg-mint px-6 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark"
          >
            Agendar cita
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
