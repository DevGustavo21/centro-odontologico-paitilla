"use client";

import { useEffect, useState } from "react";
import { TEAM, SERVICES } from "@/lib/content";

/* -------------------------------------------------------------------------- */
/*                              Datos compartidos                             */
/* -------------------------------------------------------------------------- */

type NavChild = { label: string; href: string };
type NavLink = { label: string; href: string; children?: NavChild[] };

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/sobre-nosotros" },
  {
    label: "Servicios",
    href: "/servicios",
    children: SERVICES.map((service) => ({
      label: service.title,
      href: `/servicios/${service.slug}`,
    })),
  },
  { label: "Instalaciones", href: "/instalaciones" },
  { label: "Nuestro Equipo", href: "/equipo" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

type FooterLink = { label: string; href: string };

const FOOTER_SERVICES: FooterLink[] = [
  { label: "Ortodoncia Invisible", href: "/servicios/ortodoncia-invisible" },
  { label: "Implantes Dentales", href: "/servicios/implantes-dentales" },
  { label: "Diseño de Sonrisa", href: "/servicios/diseno-de-sonrisa" },
  { label: "Odontopediatría", href: "/servicios/odontopediatria" },
  { label: "Periodoncia", href: "/servicios/periodoncia" },
  { label: "Blanqueamiento Dental", href: "/servicios/blanqueamiento-dental" },
];

const FOOTER_TEAM: FooterLink[] = TEAM.map((member) => ({
  label: member.name,
  href: `/equipo/${member.slug}`,
}));

/* -------------------------------------------------------------------------- */
/*                                   Navbar                                    */
/* -------------------------------------------------------------------------- */

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-teal-dark transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_24px_-12px_rgba(0,0,0,0.6)]" : ""
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1300px] items-center justify-between px-6">
        <a href="/" aria-label="Centro Odontológico Paitilla">
          <Logo inverted />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <div key={link.href} className="group relative">
                <a
                  href={link.href}
                  className="flex items-center gap-1 text-sm font-medium text-white transition-colors hover:text-mint"
                >
                  {link.label}
                  <Chevron className="transition-transform duration-200 group-hover:rotate-180" />
                </a>
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="grid w-[520px] grid-cols-2 gap-1 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/5">
                    {link.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        className="rounded-lg px-3 py-2.5 text-sm font-medium text-teal-dark transition-colors hover:bg-cream hover:text-accent"
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white transition-colors hover:text-mint"
              >
                {link.label}
              </a>
            )
          )}
        </div>

        <a
          href="/agendar-cita"
          className="hidden rounded-full bg-mint px-5 py-2.5 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark lg:inline-block"
        >
          Agendar Cita
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="relative z-50 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 rounded-full bg-current transition-all duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </nav>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [openSub, setOpenSub] = useState<string | null>(null);

  useEffect(() => {
    if (!open) setOpenSub(null);
  }, [open]);

  return (
    <div className="lg:hidden" aria-hidden={!open}>
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Cerrar menú"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
        className={`fixed inset-0 top-20 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panel */}
      <div
        className={`absolute left-0 right-0 top-full z-40 origin-top overflow-hidden bg-teal-darker shadow-2xl transition-all duration-300 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav className="mx-auto max-h-[calc(100vh-5rem)] max-w-[1300px] overflow-y-auto px-5 py-4">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                className={`transform transition-all duration-300 ${
                  open ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              >
                {link.children ? (
                  <div className="border-b border-white/10">
                    <div className="flex items-center">
                      <a
                        href={link.href}
                        onClick={onClose}
                        className="flex-1 py-4 text-lg font-medium text-white transition-colors hover:text-mint"
                      >
                        {link.label}
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSub((cur) =>
                            cur === link.href ? null : link.href
                          )
                        }
                        aria-label={`Mostrar ${link.label}`}
                        aria-expanded={openSub === link.href}
                        className="grid h-11 w-11 place-items-center text-mint/70 transition-colors hover:text-white"
                      >
                        <Chevron
                          className={`transition-transform duration-300 ${
                            openSub === link.href ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openSub === link.href ? "max-h-[640px]" : "max-h-0"
                      }`}
                    >
                      <ul className="flex flex-col gap-0.5 pb-3 pl-3">
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <a
                              href={child.href}
                              onClick={onClose}
                              className="block rounded-lg py-2.5 pl-4 pr-3 text-base text-mint/80 transition-colors hover:bg-white/5 hover:text-white"
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center justify-between border-b border-white/10 py-4 text-lg font-medium text-white transition-colors hover:text-mint"
                  >
                    {link.label}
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
                      className="text-mint/60 transition-transform group-hover:translate-x-1"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div
            className={`mt-5 flex flex-col gap-3 transition-all duration-300 ${
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDelay: open ? `${80 + NAV_LINKS.length * 45}ms` : "0ms" }}
          >
            <a
              href="/agendar-cita"
              onClick={onClose}
              className="rounded-full bg-mint px-5 py-3.5 text-center text-sm font-semibold text-teal-dark transition-colors hover:bg-mint-dark"
            >
              Agendar Cita
            </a>
            <div className="flex items-center justify-center gap-3 pb-1">
              <a
                href="tel:+50762334051"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <IconPhone />
                Llamar
              </a>
              <a
                href="https://wa.me/50762334051?text=Estoy%20interesado"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <IconWhatsApp />
                WhatsApp
              </a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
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
      className={className}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <img
        src="/logo.png"
        alt="Centro Odontológico Paitilla"
        className={`h-10 w-auto ${inverted ? "brightness-0 invert" : ""}`}
      />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-heading text-sm font-bold tracking-tight ${
            inverted ? "text-white" : "text-teal-dark"
          }`}
        >
          Centro Odontológico
        </span>
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.25em] ${
            inverted ? "text-mint" : "text-accent"
          }`}
        >
          Paitilla
        </span>
      </span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Page Header                                 */
/* -------------------------------------------------------------------------- */

export function PageHeader({
  title,
  subtitle,
  breadcrumb,
}: {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}) {
  return (
    <section className="mx-auto max-w-[1300px] px-6 pt-10">
      <div className="relative overflow-hidden rounded-[28px] bg-teal-dark px-8 py-14 sm:px-12 sm:py-16">
        {/* Elementos decorativos del banner (distintos al home) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Patrón de cuadrícula */}
          <svg
            className="absolute inset-0 h-full w-full text-white/[0.06]"
            fill="none"
            stroke="currentColor"
          >
            <defs>
              <pattern
                id="headerGrid"
                width="44"
                height="44"
                patternUnits="userSpaceOnUse"
              >
                <path d="M44 0H0V44" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#headerGrid)" />
          </svg>
          {/* Banda diagonal translúcida */}
          <div className="absolute -right-24 top-0 h-[200%] w-40 -rotate-12 bg-gradient-to-b from-mint/10 to-transparent" />
          {/* Aros sólidos a la derecha */}
          <div className="absolute right-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border-2 border-mint/15" />
          <div className="absolute right-24 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full border-2 border-accent/20" />
          {/* Glow inferior */}
          <div className="absolute -bottom-16 right-1/4 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
        </div>
        <nav
          aria-label="Migas de pan"
          className="relative flex items-center gap-2 text-sm text-mint/80"
        >
          <a href="/" className="transition-colors hover:text-white">
            Inicio
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-white">{breadcrumb ?? title}</span>
        </nav>
        <h1 className="relative mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="relative mt-3 max-w-2xl text-base leading-relaxed text-mint/90">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Floating WhatsApp                              */
/* -------------------------------------------------------------------------- */

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/50762334051?text=Estoy%20interesado"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 0 1 6.9 12.6 8.2 8.2 0 0 1-10.3 3.1l-.4-.2-2.9.8.8-2.8-.2-.4A8.2 8.2 0 0 1 12 3.8zm-3 3.6c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.2s1 2.6 1.1 2.8c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3-.3-.2-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.6.9-.8 1-.1.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.5-.6-.5h-.5z" />
      </svg>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Footer                                    */
/* -------------------------------------------------------------------------- */

export function Footer() {
  return (
    <footer className="bg-teal-darker text-mint/80">
      <div className="mx-auto max-w-[1300px] px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-xs text-base text-mint/80">
              Especialistas al servicio de tu sonrisa.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialLink
                href="https://www.facebook.com/centroodontologicopaitilla"
                label="Facebook"
              >
                <IconFacebook />
              </SocialLink>
              <SocialLink
                href="https://www.instagram.com/centroodontologicopaitilla/"
                label="Instagram"
              >
                <IconInstagram />
              </SocialLink>
              <SocialLink
                href="https://api.whatsapp.com/send?phone=50762334051&text=Quiero%20m%C3%A1s%20informaci%C3%B3n"
                label="WhatsApp"
              >
                <IconWhatsApp />
              </SocialLink>
            </div>
          </div>

          <FooterCol title="Servicios" links={FOOTER_SERVICES} />
          <FooterCol title="Equipo" links={FOOTER_TEAM} />

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Contáctenos
            </h3>
            <ul className="mt-4 space-y-3 text-base text-mint/80">
              <li className="flex gap-2.5">
                <IconPin />
                <span>
                  Avenida Balboa y Calle 53, Centro Especializado Paitilla,
                  Marbella, Corregimiento Bella Vista, Panamá.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconPhone />
                <span>
                  <a href="tel:+5072231093" className="transition-colors hover:text-white">
                    223-1093
                  </a>{" "}
                  /{" "}
                  <a href="tel:+5072694693" className="transition-colors hover:text-white">
                    269-4693
                  </a>{" "}
                  /{" "}
                  <a href="tel:+50762334051" className="transition-colors hover:text-white">
                    +507 6233-4051
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <IconMail />
                <a
                  href="mailto:contacto@centroodontolologicopaitilla.com"
                  className="break-all transition-colors hover:text-white"
                >
                  contacto@centroodontolologicopaitilla.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-sm text-mint/70">
          © {new Date().getFullYear()} Clínica Dental Centro Odontológico
          Paitilla. Todos los Derechos Reservados.
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-mint transition-colors hover:bg-mint hover:text-teal-darker"
    >
      {children}
    </a>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
        {title}
      </h3>
      <ul className="mt-4 space-y-2 text-base">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-mint/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                            Social / Contact Icons                          */
/* -------------------------------------------------------------------------- */

function IconFacebook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9.5c0-.3.2-.5.5-.5z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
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

function IconPin() {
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
      width="18"
      height="18"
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
      width="18"
      height="18"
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
