import type { Metadata } from "next";
import { Navbar, Footer, PageHeader } from "@/components/site";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contacto | Centro Odontológico Paitilla",
  description:
    "Contáctanos para agendar tu cita. Estamos ubicados en Avenida Balboa y Calle 53, Paitilla, Panamá. Teléfono, correo y WhatsApp disponibles.",
};

const INFO = [
  {
    label: "Dirección",
    value:
      "Avenida Balboa y Calle 53, Centro Especializado Paitilla, Marbella, Corregimiento Bella Vista, Panamá.",
    icon: IconPin,
  },
  {
    label: "Teléfono",
    value: "223-1093 / 269-4693 / +507 6233-4051",
    icon: IconPhone,
  },
  {
    label: "Email",
    value: "contacto@centroodontolologicopaitilla.com",
    icon: IconMail,
  },
];

export default function ContactoPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      <PageHeader
        title="Contacto"
        breadcrumb="Contacto"
        subtitle="Estamos para atenderte. Visítanos, llámanos o escríbenos y con gusto resolveremos tus dudas."
      />

      <section className="mx-auto max-w-[1300px] px-6 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {INFO.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-7 shadow-sm"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-teal-dark ring-1 ring-black/5">
                  <Icon />
                </span>
                <h2 className="font-heading text-lg font-bold text-teal-dark">
                  {item.label}
                </h2>
                <p className="text-base leading-relaxed text-ink-soft">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl ring-1 ring-black/5">
            <iframe
              title="Ubicación Centro Odontológico Paitilla"
              src="https://www.google.com/maps?q=Avenida+Balboa+y+Calle+53,+Marbella,+Panama&output=embed"
              className="h-full min-h-[460px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}

function IconPin() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}
