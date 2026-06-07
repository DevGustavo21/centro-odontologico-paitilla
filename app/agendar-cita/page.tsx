import type { Metadata } from "next";
import { Navbar, Footer, PageHeader } from "@/components/site";
import { AppointmentForm } from "@/components/appointment-form";

export const metadata: Metadata = {
  title: "Agendar Cita | Centro Odontológico Paitilla",
  description:
    "Agenda tu cita en el Centro Odontológico Paitilla. Completa el formulario con tus datos, el servicio que necesitas y tu fecha y hora preferidas.",
};

const HOURS = [
  { day: "Lunes a Viernes", time: "8:00 AM – 5:00 PM" },
  { day: "Sábado", time: "8:00 AM – 12:00 PM" },
  { day: "Domingo", time: "Cerrado" },
];

export default function AgendarCitaPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      <PageHeader
        title="Agendar Cita"
        breadcrumb="Agendar Cita"
        subtitle="Reserva tu cita en pocos pasos. Llena tus datos y nos pondremos en contacto para confirmar tu consulta."
      />

      <section className="mx-auto max-w-[1300px] px-6 py-14">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AppointmentForm />
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-2xl bg-teal-dark p-7 text-mint/90">
              <h2 className="font-heading text-lg font-bold text-white">
                Información de contacto
              </h2>
              <ul className="mt-4 space-y-4 text-base">
                <li className="flex items-start gap-3">
                  <IconPin />
                  <span>
                    Avenida Balboa y Calle 53, Centro Especializado Paitilla,
                    Marbella, Panamá.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <IconPhone />
                  <span>
                    <a href="tel:+5072231093" className="transition-colors hover:text-white">
                      223-1093
                    </a>{" "}
                    /{" "}
                    <a href="tel:+50762334051" className="transition-colors hover:text-white">
                      +507 6233-4051
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <IconMail />
                  <a
                    href="mailto:contacto@centroodontolologicopaitilla.com"
                    className="break-all transition-colors hover:text-white"
                  >
                    contacto@centroodontolologicopaitilla.com
                  </a>
                </li>
              </ul>

              <a
                href="https://wa.me/50762334051?text=Quiero%20agendar%20una%20cita"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <IconWhatsApp />
                Agendar por WhatsApp
              </a>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-7 shadow-sm">
              <h2 className="font-heading text-lg font-bold text-teal-dark">
                Horario de atención
              </h2>
              <ul className="mt-4 space-y-3">
                {HOURS.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between border-b border-black/5 pb-3 text-base last:border-0 last:pb-0"
                  >
                    <span className="text-ink-soft">{h.day}</span>
                    <span className="font-medium text-teal-dark">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function IconPin() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 shrink-0"
    >
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 shrink-0"
    >
      <path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 shrink-0"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 0 1 6.9 12.6 8.2 8.2 0 0 1-10.3 3.1l-.4-.2-2.9.8.8-2.8-.2-.4A8.2 8.2 0 0 1 12 3.8zm-3 3.6c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.2s1 2.6 1.1 2.8c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3-.3-.2-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.6.9-.8 1-.1.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.5-.6-.5h-.5z" />
    </svg>
  );
}
