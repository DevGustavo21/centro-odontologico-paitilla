"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="flex flex-col gap-4 rounded-2xl bg-teal-dark p-7 sm:p-9"
    >
      <h2 className="font-heading text-xl font-bold text-white">
        Envíanos un mensaje
      </h2>
      <Field label="Nombre" name="nombre" placeholder="Tu nombre" required />
      <Field
        label="Correo"
        name="correo"
        type="email"
        placeholder="tucorreo@ejemplo.com"
        required
      />
      <Field label="Asunto" name="asunto" placeholder="¿En qué te ayudamos?" />
      <div>
        <label
          htmlFor="mensaje"
          className="mb-1.5 block text-xs font-medium text-mint/90"
        >
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          placeholder="Escribe tu mensaje"
          required
          className="w-full rounded-lg border border-white/20 bg-teal-soft px-4 py-3 text-base text-white placeholder:text-white/55 focus:border-mint focus:outline-none focus:ring-1 focus:ring-mint"
        />
      </div>
      <button
        type="submit"
        className="mt-1 w-fit rounded-full bg-mint px-7 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark"
      >
        Enviar
      </button>
      {submitted && (
        <p className="text-base font-medium text-mint">
          ¡Gracias! Hemos recibido tu mensaje y te contactaremos pronto.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-xs font-medium text-mint/90"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-white/20 bg-teal-soft px-4 py-3 text-base text-white placeholder:text-white/55 focus:border-mint focus:outline-none focus:ring-1 focus:ring-mint"
      />
    </div>
  );
}
