import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pago confirmado (MVP) | SitioPrincipal",
  description:
    "Pantalla de confirmación placeholder para el MVP. Luego redirige al dashboard (Angular).",
};

const planLabel: Record<string, string> = {
  basic: "Básico",
  plus: "Plus",
  premium: "Premium",
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;
  const selected = plan && planLabel[plan] ? plan : "plus";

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
          <Link href="/examples" className="text-zinc-700 hover:text-zinc-900">
            Ejemplos
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Pago confirmado (simulado)
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Listo. Tu sitio está en marcha.
          </h1>
          <p className="mt-4 text-pretty text-lg leading-8 text-zinc-600">
            Plan seleccionado: <span className="font-medium">{planLabel[selected]}</span>.
            En la integración real: el webhook valida el pago y se crea la cuenta
            + WeddingSite en Spring Boot.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6">
              <h2 className="text-base font-semibold">Siguiente paso</h2>
              <p className="mt-2 text-sm text-zinc-600">
                Completa el onboarding y configura módulos desde el dashboard.
              </p>
              <div className="mt-6">
                <a
                  href="http://app.sitio-principal.localhost:4200"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Ir al dashboard (placeholder)
                </a>
              </div>
              <p className="mt-3 text-xs text-zinc-500">
                Nota: esto apunta a una URL local ficticia. Luego se reemplaza por
                el dominio real de Angular (app.).
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
              <h2 className="text-base font-semibold">Compartir</h2>
              <p className="mt-2 text-sm text-zinc-600">
                Cuando publiques, tu sitio quedará disponible en una URL como:
              </p>
              <div className="mt-4 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm">
                https://www.sitio-principal.com/w/tu-slug
              </div>
              <div className="mt-6">
                <Link
                  href="/w/demo"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                >
                  Ver un demo ahora
                </Link>
              </div>
            </div>
          </div>

          <section className="mt-10 rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
            <h3 className="text-base font-semibold">
              Arquitectura real del flujo (resumen)
            </h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-700">
              <li>Next.js inicia checkout (API Spring Boot).</li>
              <li>Proveedor procesa pago y vuelve a success/cancel.</li>
              <li>Webhook confirma y activa el plan en backend.</li>
              <li>Angular dashboard usa JWT/refresh y consume API REST.</li>
              <li>Next.js renderiza /w/[slug] con SSR/ISR y metadata dinámica.</li>
            </ol>
          </section>
        </div>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SitioPrincipal</p>
          <p className="text-zinc-500">Confirmación placeholder (MVP).</p>
        </div>
      </footer>
    </div>
  );
}
