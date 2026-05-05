import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "RSVP enviado | SitioPrincipal",
  description: "Confirmación de RSVP enviada (MVP).",
  robots: { index: false, follow: false },
};

type WeddingRsvpPublicConfig = {
  slug: string;
  coupleNames: string;
  isPublished: boolean;
  rsvpEnabled: boolean;
};

const MOCK_PUBLIC_CONFIG: Record<string, WeddingRsvpPublicConfig> = {
  demo: {
    slug: "demo",
    coupleNames: "Camila & Diego",
    isPublished: true,
    rsvpEnabled: true,
  },
  "lucia-martin": {
    slug: "lucia-martin",
    coupleNames: "Lucía & Martín",
    isPublished: true,
    rsvpEnabled: true,
  },
  "vale-jose": {
    slug: "vale-jose",
    coupleNames: "Vale & José",
    isPublished: true,
    rsvpEnabled: true,
  },
};

async function getPublicConfig(slug: string) {
  return MOCK_PUBLIC_CONFIG[slug] ?? null;
}

export default async function RsvpSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { slug } = await params;
  const { status } = await searchParams;

  const cfg = await getPublicConfig(slug);
  if (!cfg || !cfg.isPublished || !cfg.rsvpEnabled) notFound();

  const isYes = status === "yes";
  const badgeText = isYes ? "Asistencia confirmada" : "Respuesta registrada";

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
          <p className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            {badgeText}
          </p>

          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Gracias
          </h1>

          <p className="mt-3 text-sm leading-7 text-zinc-700">
            Tu respuesta fue enviada a <span className="font-medium">{cfg.coupleNames}</span>.
            {isYes ? " ¡Nos vemos en la boda!" : " Gracias por avisar."}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/w/${slug}`}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Volver al sitio
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Ir a SitioPrincipal
            </Link>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 text-xs leading-5 text-zinc-600">
          <p className="font-medium text-zinc-900">Nota MVP</p>
          <p className="mt-2">
            Por ahora no hay persistencia. En la fase Spring Boot, esta pantalla
            se mostrará luego de un <code>POST</code> real que cree un registro
            RSVP en PostgreSQL (asociado a WeddingSite + Guest si aplica).
          </p>
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto w-full max-w-3xl px-5 py-8 text-center text-xs text-zinc-500">
          <p>
            RSVP (MVP) ·{" "}
            <Link href="/" className="underline underline-offset-4">
              SitioPrincipal
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
