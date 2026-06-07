import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar, Footer } from "@/components/site";
import { BLOG_POSTS, getPostBySlug } from "@/lib/content";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return { title: "Artículo no encontrado | Centro Odontológico Paitilla" };
  }
  return {
    title: `${post.title} | Centro Odontológico Paitilla`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: "article",
    },
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      <article className="mx-auto max-w-[1300px] px-6 pt-12">
        <nav
          aria-label="Migas de pan"
          className="flex items-center gap-2 text-sm text-ink-soft"
        >
          <a href="/" className="transition-colors hover:text-teal-dark">
            Inicio
          </a>
          <span aria-hidden="true">/</span>
          <a href="/blog" className="transition-colors hover:text-teal-dark">
            Blog
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-teal-dark">{post.category}</span>
        </nav>

        <span className="mt-6 inline-block w-fit rounded-full bg-mint/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-dark">
          {post.category}
        </span>
        <h1 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-teal-dark sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-4 flex items-center gap-3 text-sm text-ink-soft">
          <span>{post.date}</span>
          <span aria-hidden="true">•</span>
          <span>{post.readingTime}</span>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl bg-cream ring-1 ring-black/5">
          <img
            src={post.image}
            alt={post.title}
            className="aspect-[16/9] w-full object-cover"
            loading="eager"
          />
        </div>

        <div className="mt-8 flex flex-col gap-5">
          {post.body.map((paragraph, i) => (
            <p key={i} className="text-base leading-relaxed text-ink-soft">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-teal-dark p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-xl font-bold text-white">
              ¿Tienes dudas sobre tu salud dental?
            </h2>
            <p className="mt-1 text-base text-mint/90">
              Agenda una valoración con nuestros especialistas.
            </p>
          </div>
          <a
            href="/agendar-cita"
            className="shrink-0 rounded-full bg-mint px-6 py-3 text-sm font-medium text-teal-dark transition-colors hover:bg-mint-dark"
          >
            Agendar cita
          </a>
        </div>
      </article>

      <section className="mx-auto max-w-[1300px] px-6 py-16">
        <h2 className="mb-6 font-heading text-2xl font-bold text-teal-dark sm:text-3xl">
          Artículos relacionados
        </h2>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <a
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-dark/30 hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-cream">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-base font-bold leading-snug text-teal-dark">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-base leading-relaxed text-ink-soft">
                  {p.excerpt}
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
