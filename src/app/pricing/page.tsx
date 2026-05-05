import Link from "next/link";
import type { Metadata } from "next";
import { PLANS } from "@/data/weddings";

export const metadata: Metadata = {
  title: "Planes y precios | SitioPrincipal",
  description:
    "Elige un plan para crear tu web de boda y gestionar confirmaciones (RSVP).",
};

export default function PricingPage() {
  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          SitioPrincipal
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="/examples" className="text-zinc-700 hover:text-zinc-900">
            Ejemplos
          </Link>
          <Link
            href="/checkout"
            className="rounded-full bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-800"
          >
            Comprar
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
        <div className="max-w-2xl">
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Planes simples para un MVP sólido
          </h1>
          <p className="mt-4 text-pretty text-lg leading-8 text-zinc-600">
            Empieza con lo esencial: web pública elegante + confirmación de
            asistencia. Luego puedes escalar a módulos premium sin rehacer todo.
          </p>
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.id}
              className={[
                "rounded-3xl border p-6",
                p.featured
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-white text-zinc-900",
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{p.name}</h2>
                  <p
                    className={[
                      "mt-1 text-sm",
                      p.featured ? "text-zinc-200" : "text-zinc-600",
                    ].join(" ")}
                  >
                    {p.note}
                  </p>
                </div>
                {p.featured ? (
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                    Recomendado
                  </span>
                ) : null}
              </div>

              <p className="mt-6 text-3xl font-semibold tracking-tight">
                {p.price}
              </p>

              <ul
                className={[
                  "mt-6 space-y-3 text-sm",
                  p.featured ? "text-zinc-200" : "text-zinc-700",
                ].join(" ")}
              >
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span
                      className={[
                        "mt-0.5 inline-block h-5 w-5 rounded-full",
                        p.featured ? "bg-white/20" : "bg-zinc-100",
                      ].join(" ")}
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href={`/checkout?plan=${p.id}`}
                  className={[
                    "inline-flex h-11 w-full items-center justify-center rounded-full px-6 text-sm font-medium transition-colors",
                    p.featured
                      ? "bg-white text-zinc-900 hover:bg-zinc-100"
                      : "bg-zinc-900 text-white hover:bg-zinc-800",
                  ].join(" ")}
                >
                  Elegir {p.name}
                </Link>
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SitioPrincipal</p>
          <p className="text-zinc-500">
            Precios referenciales para el MVP (ajustables).
          </p>
        </div>
      </footer>
    </div>
  );
}
