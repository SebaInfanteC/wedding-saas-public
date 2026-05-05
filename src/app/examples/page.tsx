import Link from "next/link";
import type { Metadata } from "next";
import { DEMOS } from "@/data/weddings";

export const metadata: Metadata = {
  title: "Ejemplos | SitioPrincipal",
  description:
    "Explora ejemplos de sitios de boda (demo) con módulos como ubicación, dress code y RSVP.",
};

export default function ExamplesPage() {
  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          SitioPrincipal
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="/pricing" className="text-zinc-700 hover:text-zinc-900">
            Planes
          </Link>
          <Link
            href="/checkout"
            className="rounded-full bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-800"
          >
            Comenzar
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
        <div className="max-w-2xl">
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Ejemplos y demos
          </h1>
          <p className="mt-4 text-pretty text-lg leading-8 text-zinc-600">
            Estos son demos del sitio público de boda. En el MVP, el contenido es
            mock; luego se conecta a Spring Boot + PostgreSQL.
          </p>
        </div>

        <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DEMOS.map((d) => (
            <Link
              key={d.slug}
              href={`/w/${d.slug}`}
              className="group rounded-3xl border border-zinc-200 bg-white p-6 transition-colors hover:bg-zinc-50"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{d.title}</h2>
                  <p className="mt-1 text-sm text-zinc-600">{d.subtitle}</p>
                </div>
                <span className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700">
                  /w/{d.slug}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {d.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 text-sm font-medium text-zinc-900 underline underline-offset-4">
                Ver demo
              </div>
            </Link>
          ))}
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SitioPrincipal</p>
          <p className="text-zinc-500">Demos del sitio público (MVP).</p>
        </div>
      </footer>
    </div>
  );
}
