import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getRsvpConfig } from "@/lib/api";
import { formatDateHuman } from "@/lib/format";
import type { RsvpStatus } from "@/types/wedding";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cfg = await getRsvpConfig(slug);

  if (!cfg || !cfg.isPublished || !cfg.rsvpEnabled) {
    return {
      title: "RSVP no disponible | SitioPrincipal",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `RSVP · ${cfg.coupleNames}`,
    description:
      "Confirma tu asistencia para ayudar a los novios a organizar el evento.",
    openGraph: {
      title: `RSVP · ${cfg.coupleNames}`,
      description:
        "Confirma tu asistencia para ayudar a los novios a organizar el evento.",
      type: "website",
    },
  };
}

// Fase 2: reemplazar por POST a /api/public/wedding-sites/{slug}/rsvps
async function submitRsvp(formData: FormData) {
  "use server";

  const slug = String(formData.get("slug") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const status = String(formData.get("status") ?? "") as RsvpStatus;
  const message = String(formData.get("message") ?? "").trim();

  if (!slug) throw new Error("missing slug");
  if (!name || name.length < 2) throw new Error("invalid name");
  if (status !== "yes" && status !== "no") throw new Error("invalid status");

  void message;

  redirect(`/w/${encodeURIComponent(slug)}/rsvp/success?status=${status}`);
}

export default async function RsvpPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cfg = await getRsvpConfig(slug);

  if (!cfg || !cfg.isPublished) notFound();
  if (!cfg.rsvpEnabled) notFound();

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-4">
          <Link href={`/w/${slug}`} className="text-xs font-semibold tracking-tight">
            Volver a /w/{slug}
          </Link>
          <div className="text-xs text-zinc-600">RSVP</div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 pb-16 pt-8">
        <section className="rounded-3xl border border-zinc-200 bg-white p-6">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Confirmar asistencia
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            {cfg.coupleNames} · {formatDateHuman(cfg.eventDateISO)}
          </p>

          <form action={submitRsvp} className="mt-8 grid gap-4">
            <input type="hidden" name="slug" value={slug} />

            <label className="grid gap-2 text-sm">
              <span className="font-medium">Tu nombre</span>
              <input
                name="name"
                required
                minLength={2}
                className="h-11 rounded-xl border border-zinc-200 px-4 outline-none focus:border-zinc-900"
                placeholder="Ej: Antonia Pérez"
                autoComplete="name"
              />
            </label>

            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium">¿Asistirás?</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-zinc-200 p-4 hover:bg-zinc-50">
                  <input
                    type="radio"
                    name="status"
                    value="yes"
                    required
                    className="h-4 w-4"
                  />
                  <div>
                    <div className="text-sm font-semibold">Sí, asistiré</div>
                    <div className="text-xs text-zinc-600">
                      Nos ayuda a planificar.
                    </div>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-zinc-200 p-4 hover:bg-zinc-50">
                  <input
                    type="radio"
                    name="status"
                    value="no"
                    required
                    className="h-4 w-4"
                  />
                  <div>
                    <div className="text-sm font-semibold">No podré</div>
                    <div className="text-xs text-zinc-600">
                      Gracias por avisar.
                    </div>
                  </div>
                </label>
              </div>
            </fieldset>

            <label className="grid gap-2 text-sm">
              <span className="font-medium">Mensaje (opcional)</span>
              <textarea
                name="message"
                className="min-h-28 rounded-xl border border-zinc-200 px-4 py-3 outline-none focus:border-zinc-900"
                placeholder="Ej: ¡Felicitaciones! Nos vemos allá."
              />
            </label>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Enviar RSVP
              </button>
              <Link
                href={`/w/${slug}`}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Cancelar
              </Link>
            </div>
          </form>
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto w-full max-w-3xl px-5 py-8 text-center text-xs text-zinc-500">
          <p>
            RSVP ·{" "}
            <Link href="/" className="underline underline-offset-4">
              SitioPrincipal
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
