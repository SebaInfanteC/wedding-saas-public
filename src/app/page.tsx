import Link from "next/link";

export default function Home() {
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
          <Link
            href="/checkout"
            className="rounded-full bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-800"
          >
            Comenzar
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-zinc-600">
              Web de boda + RSVP en minutos (MVP)
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Tu boda, organizada y hermosa en un solo enlace.
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-lg leading-8 text-zinc-600">
              Centraliza ubicación, horarios, dress code, galería de fotos y
              confirmación de asistencia. Comparte un link con tus invitados y
              reduce mensajes repetidos.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/checkout"
                className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Elegir plan
              </Link>
              <Link
                href="/w/demo"
                className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Ver demo
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-6 text-sm">
              <div className="rounded-2xl border border-zinc-200 p-4">
                <dt className="font-medium">Setup guiado</dt>
                <dd className="mt-1 text-zinc-600">
                  Plantilla + módulos activables.
                </dd>
              </div>
              <div className="rounded-2xl border border-zinc-200 p-4">
                <dt className="font-medium">RSVP básico</dt>
                <dd className="mt-1 text-zinc-600">
                  Confirmaciones centralizadas.
                </dd>
              </div>
              <div className="rounded-2xl border border-zinc-200 p-4">
                <dt className="font-medium">Mobile-first</dt>
                <dd className="mt-1 text-zinc-600">Rápido y compartible.</dd>
              </div>
              <div className="rounded-2xl border border-zinc-200 p-4">
                <dt className="font-medium">SEO & Open Graph</dt>
                <dd className="mt-1 text-zinc-600">
                  Links bonitos al compartir.
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                    Vista previa
                  </p>
                  <h2 className="mt-2 text-lg font-semibold">
                    Camila & Diego
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Sábado 18 de Octubre, 18:00
                  </p>
                </div>
                <div className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700">
                  /w/camila-diego
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <div className="h-10 rounded-xl bg-zinc-100" />
                <div className="h-24 rounded-xl bg-zinc-100" />
                <div className="h-16 rounded-xl bg-zinc-100" />
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="text-xs text-zinc-500">
                  Publicado · RSVP activo
                </div>
                <Link
                  href="/w/demo"
                  className="text-sm font-medium text-zinc-900 underline underline-offset-4"
                >
                  Abrir demo
                </Link>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-zinc-500">
              Nota MVP: el dashboard y pagos se integran con el backend Spring
              Boot en las siguientes fases.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SitioPrincipal</p>
          <p className="text-zinc-500">
            Hecho para un MVP: simple, rápido, escalable.
          </p>
        </div>
      </footer>
    </div>
  );
}
