import type { Metadata } from "next";
import { Navbar, Footer, PageHeader } from "@/components/site";
import { BLOG_POSTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog | Centro Odontológico Paitilla",
  description:
    "Consejos, novedades y artículos sobre salud dental, tratamientos y cuidado de tu sonrisa por los especialistas del Centro Odontológico Paitilla.",
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      <PageHeader
        title="Blog"
        breadcrumb="Blog"
        subtitle="Información útil sobre salud bucal, tratamientos y consejos para cuidar tu sonrisa."
      />

      <section className="mx-auto max-w-[1300px] px-6 py-14">
        {featured && (
          <a
            href={`/blog/${featured.slug}`}
            className="group mb-12 grid overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md md:grid-cols-2"
          >
            <div className="aspect-[16/10] overflow-hidden bg-cream md:aspect-auto">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="eager"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
              <span className="w-fit rounded-full bg-mint/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-dark">
                {featured.category}
              </span>
              <h2 className="font-heading text-2xl font-bold leading-tight text-teal-dark sm:text-3xl">
                {featured.title}
              </h2>
              <p className="text-base leading-relaxed text-ink-soft">
                {featured.excerpt}
              </p>
              <div className="flex items-center gap-3 text-sm text-ink-soft">
                <span>{featured.date}</span>
                <span aria-hidden="true">•</span>
                <span>{featured.readingTime}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-teal-dark">
                Leer artículo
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
        )}

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-dark/30 hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-cream">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-ink-soft">
                  <span className="rounded-full bg-mint/30 px-2.5 py-0.5 font-semibold uppercase tracking-wider text-teal-dark">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
                <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-teal-dark">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 text-base leading-relaxed text-ink-soft">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-teal-dark">
                  Leer más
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

      <Footer />
    </main>
  );
}
