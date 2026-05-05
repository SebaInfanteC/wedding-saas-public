import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout (MVP) | SitioPrincipal",
  description:
    "Checkout placeholder para el MVP. La integración real (Stripe/MercadoPago) se conecta luego con Spring Boot.",
};

const planLabel: Record<string, string> = {
  basic: "Básico",
  plus: "Plus",
  premium: "Premium",
};

export default async function CheckoutPage({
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
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Checkout (placeholder)
          </h1>
          <p className="mt-4 text-pretty text-lg leading-8 text-zinc-600">
            En el MVP, esta pantalla simula el checkout para validar conversión y
            flujo. La compra real se integra con Spring Boot + Stripe o Mercado
            Pago.
          </p>
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6">
            <h2 className="text-base font-semibold">Datos para crear cuenta</h2>
            <p className="mt-2 text-sm text-zinc-600">
              (Mock) En producción: email + password o magic link, y luego pago.
            </p>

            <form className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Email</span>
                <input
                  className="h-11 rounded-xl border border-zinc-200 px-4 outline-none focus:border-zinc-900"
                  placeholder="novios@email.com"
                />
              </label>

              <label className="grid gap-2 text-sm">
                <span className="font-medium">Nombre de pareja</span>
                <input
                  className="h-11 rounded-xl border border-zinc-200 px-4 outline-none focus:border-zinc-900"
                  placeholder="Camila & Diego"
                />
              </label>

              <label className="grid gap-2 text-sm">
                <span className="font-medium">Slug del sitio</span>
                <div className="flex items-center gap-2">
                  <span className="select-none rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-600">
                    /w/
                  </span>
                  <input
                    className="h-11 w-full rounded-xl border border-zinc-200 px-4 outline-none focus:border-zinc-900"
                    placeholder="camila-diego"
                  />
                </div>
                <span className="text-xs text-zinc-500">
                  En backend: validación de unicidad + reserva de slug.
                </span>
              </label>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/checkout/success?plan=${selected}`}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Simular pago exitoso
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                >
                  Cambiar plan
                </Link>
              </div>
            </form>
          </div>

          <aside className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
            <h2 className="text-base font-semibold">Resumen</h2>
            <dl className="mt-4 grid gap-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-zinc-600">Plan</dt>
                <dd className="font-medium">{planLabel[selected]}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-zinc-600">Tipo</dt>
                <dd className="font-medium">Pago único</dd>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-200 pt-3">
                <dt className="text-zinc-600">Total</dt>
                <dd className="text-base font-semibold">ver /pricing</dd>
              </div>
            </dl>

            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 text-xs leading-5 text-zinc-600">
              <p className="font-medium text-zinc-900">
                Implementación real (próxima fase)
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Next.js llama a backend para crear Checkout Session.</li>
                <li>Proveedor (Stripe/MercadoPago) redirige a pago.</li>
                <li>Webhook confirma pago en Spring Boot.</li>
                <li>Se crea Account/WeddingSite y se habilita dashboard.</li>
              </ul>
            </div>
          </aside>
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SitioPrincipal</p>
          <p className="text-zinc-500">Checkout placeholder (MVP).</p>
        </div>
      </footer>
    </div>
  );
}
