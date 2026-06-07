"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/content";

const TIME_SLOTS = [
  "08:00 AM",
  "08:30 AM",
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
];

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-black/10 bg-white p-10 text-center shadow-sm">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-mint/30 text-teal-dark">
          <svg
            width="32"
            height="32"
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
        <h2 className="font-heading text-2xl font-bold text-teal-dark">
          ¡Solicitud enviada!
        </h2>
        <p className="max-w-md text-base leading-relaxed text-ink-soft">
          Hemos recibido tu solicitud de cita. Nuestro equipo se pondrá en
          contacto contigo a la brevedad para confirmar la fecha y hora.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 rounded-full border border-teal-dark/30 px-6 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-teal-dark hover:text-white"
        >
          Agendar otra cita
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      className="rounded-2xl border border-black/10 bg-white p-7 shadow-sm sm:p-9"
    >
      <h2 className="font-heading text-xl font-bold text-teal-dark">
        Datos de la cita
      </h2>
      <p className="mt-1 text-base text-ink-soft">
        Completa el formulario y te contactaremos para confirmar.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Nombre completo" name="nombre" placeholder="Tu nombre" required />
        <Field
          label="Edad"
          name="edad"
          type="number"
          placeholder="Ej. 32"
          min={1}
          max={120}
          required
        />
        <Field
          label="Teléfono"
          name="telefono"
          type="tel"
          placeholder="+507 0000-0000"
          required
        />
        <Field
          label="Correo electrónico"
          name="correo"
          type="email"
          placeholder="tucorreo@ejemplo.com"
          required
        />

        <div className="sm:col-span-2">
          <Label htmlFor="servicio">Tipo de consulta o servicio</Label>
          <select
            id="servicio"
            name="servicio"
            required
            defaultValue=""
            className="w-full rounded-lg border border-black/15 bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            <option value="Consulta general">Consulta general</option>
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="fecha">Fecha preferida</Label>
          <input
            id="fecha"
            name="fecha"
            type="date"
            required
            className="w-full rounded-lg border border-black/15 bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div>
          <Label htmlFor="hora">Hora preferida</Label>
          <select
            id="hora"
            name="hora"
            required
            defaultValue=""
            className="w-full rounded-lg border border-black/15 bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="" disabled>
              Selecciona una hora
            </option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="mensaje">Mensaje (opcional)</Label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={4}
            placeholder="Cuéntanos brevemente el motivo de tu consulta"
            className="w-full rounded-lg border border-black/15 bg-cream px-4 py-3 text-base text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-full bg-teal-dark px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-darker sm:w-auto sm:px-10"
      >
        Enviar solicitud
      </button>
    </form>
  );
}

function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-teal-dark"
    >
      {children}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  min,
  max,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  min?: number;
  max?: number;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        className="w-full rounded-lg border border-black/15 bg-cream px-4 py-3 text-base text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
      />
    </div>
  );
}
