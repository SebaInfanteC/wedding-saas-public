import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWeddingSite } from "@/lib/api";
import { formatDateHuman, diffToCountdown, slugToTitle } from "@/lib/format";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const site = await getWeddingSite(slug);

  if (!site || !site.settings.isPublished) {
    return {
      title: "Sitio no disponible | SitioPrincipal",
      description: "Este sitio de boda no está disponible.",
      robots: { index: false, follow: false },
    };
  }

  const title = `${site.coupleNames} | Invitación`;
  const description = `Toda la información de la boda: fecha, ubicación, dress code y RSVP. (${site.city ?? "Evento"})`;
  const ogImageUrl = `https://picsum.photos/seed/og-${encodeURIComponent(slug)}/1200/630`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: ogImageUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function WeddingPublicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = await getWeddingSite(slug);

  if (!site || !site.settings.isPublished) notFound();

  const modules = [...site.modules]
    .filter((m) => m.enabled)
    .sort((a, b) => a.order - b.order);

  const countdown = diffToCountdown(site.dateISO);

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xs font-semibold tracking-tight">
            SitioPrincipal
          </Link>
          <div className="text-xs text-zinc-600">/w/{site.slug}</div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 pb-16 pt-8">
        {modules.map((m) => {
          switch (m.key) {
            case "hero":
              return (
                <section key={m.key} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                    Invitación
                  </p>
                  <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                    {site.coupleNames}
                  </h1>
                  <p className="mt-3 text-pretty text-base leading-7 text-zinc-600">
                    {formatDateHuman(site.dateISO)}
                    {site.city ? ` · ${site.city}` : ""}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {site.settings.rsvpEnabled ? (
                      <a
                        href={`/w/${site.slug}/rsvp`}
                        className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white hover:bg-zinc-800"
                      >
                        Confirmar asistencia
                      </a>
                    ) : null}
                    <a
                      href={site.location?.googleMapsUrl ?? "#location"}
                      className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                    >
                      Ver ubicación
                    </a>
                  </div>
                </section>
              );

            case "countdown":
              return (
                <section
                  key={m.key}
                  className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6"
                >
                  <h2 className="text-base font-semibold">Cuenta regresiva</h2>
                  <p className="mt-2 text-sm text-zinc-600">
                    Faltan (estimado, calculado en servidor):
                  </p>
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {[
                      { label: "Días", value: countdown.days },
                      { label: "Horas", value: countdown.hours },
                      { label: "Minutos", value: countdown.minutes },
                    ].map((x) => (
                      <div
                        key={x.label}
                        className="rounded-2xl bg-zinc-50 p-4 text-center"
                      >
                        <div className="text-2xl font-semibold tabular-nums">
                          {x.value}
                        </div>
                        <div className="mt-1 text-xs text-zinc-600">{x.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-zinc-500">
                    En la versión final, esto se hace client-side para ser exacto en tiempo real.
                  </p>
                </section>
              );

            case "message":
              return (
                <section
                  key={m.key}
                  className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6"
                >
                  <h2 className="text-base font-semibold">Mensaje</h2>
                  <p className="mt-3 text-sm leading-7 text-zinc-700">
                    {site.message ?? `Bienvenidos a la boda de ${slugToTitle(site.slug)}.`}
                  </p>
                </section>
              );

            case "location":
              return (
                <section
                  key={m.key}
                  id="location"
                  className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6"
                >
                  <h2 className="text-base font-semibold">Ubicación</h2>
                  {site.location ? (
                    <>
                      <p className="mt-2 text-sm text-zinc-700">
                        <span className="font-medium">{site.location.name}</span>
                        <br />
                        <span className="text-zinc-600">{site.location.address}</span>
                      </p>
                      <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
                        <div className="p-4 text-xs text-zinc-600">
                          Mapa (placeholder). En el MVP usaremos link a Google Maps.
                        </div>
                      </div>
                      {site.location.googleMapsUrl ? (
                        <div className="mt-4">
                          <a
                            className="inline-flex h-10 items-center justify-center rounded-full border border-zinc-200 bg-white px-5 text-sm font-medium hover:bg-zinc-50"
                            href={site.location.googleMapsUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Abrir en Google Maps
                          </a>
                        </div>
                      ) : null}
                    </>
                  ) : (
                    <p className="mt-2 text-sm text-zinc-600">
                      Ubicación por confirmar.
                    </p>
                  )}
                </section>
              );

            case "gallery":
              return (
                <section
                  key={m.key}
                  className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6"
                >
                  <h2 className="text-base font-semibold">Galería</h2>
                  <p className="mt-2 text-sm text-zinc-600">
                    (MVP) Imágenes mock. En producción: CDN (R2/S3) + referencias en DB.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {(site.gallery ?? []).map((img) => (
                      <div
                        key={img.id}
                        className="aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.url}
                          alt={img.alt ?? "Foto"}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              );

            case "dresscode":
              return (
                <section
                  key={m.key}
                  className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6"
                >
                  <h2 className="text-base font-semibold">Dress code</h2>
                  <p className="mt-2 text-sm text-zinc-700">
                    {site.dressCode ?? "Por confirmar"}
                  </p>
                </section>
              );

            case "itinerary":
              return (
                <section
                  key={m.key}
                  className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6"
                >
                  <h2 className="text-base font-semibold">Cronograma</h2>
                  <div className="mt-4 grid gap-3">
                    {(site.itinerary ?? []).map((it) => (
                      <div
                        key={`${it.time}-${it.title}`}
                        className="flex items-start justify-between gap-4 rounded-2xl bg-zinc-50 p-4"
                      >
                        <div>
                          <div className="text-sm font-medium">{it.title}</div>
                          {it.description ? (
                            <div className="mt-1 text-xs text-zinc-600">
                              {it.description}
                            </div>
                          ) : null}
                        </div>
                        <div className="text-sm font-semibold tabular-nums text-zinc-900">
                          {it.time}
                        </div>
                      </div>
                    ))}
                    {(!site.itinerary || site.itinerary.length === 0) && (
                      <p className="text-sm text-zinc-600">
                        Aún no hay cronograma.
                      </p>
                    )}
                  </div>
                </section>
              );

            case "rsvp":
              return (
                <section
                  key={m.key}
                  className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6"
                >
                  <h2 className="text-base font-semibold">RSVP</h2>
                  <p className="mt-2 text-sm text-zinc-600">
                    En el MVP: formulario público por slug. En producción: token por invitado o código.
                  </p>
                  {site.settings.rsvpEnabled ? (
                    <div className="mt-5">
                      <a
                        href={`/w/${site.slug}/rsvp`}
                        className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white hover:bg-zinc-800"
                      >
                        Confirmar asistencia
                      </a>
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-zinc-600">
                      El RSVP está deshabilitado.
                    </p>
                  )}
                </section>
              );

            case "contact":
              return (
                <section
                  key={m.key}
                  className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6"
                >
                  <h2 className="text-base font-semibold">Contacto</h2>
                  {site.contact ? (
                    <div className="mt-3 text-sm text-zinc-700">
                      <div className="font-medium">{site.contact.name}</div>
                      {site.contact.phone ? (
                        <div className="text-zinc-600">{site.contact.phone}</div>
                      ) : null}
                      {site.contact.email ? (
                        <div className="text-zinc-600">{site.contact.email}</div>
                      ) : null}
                      {site.contact.whatsappUrl ? (
                        <div className="mt-4">
                          <a
                            className="inline-flex h-10 items-center justify-center rounded-full border border-zinc-200 bg-white px-5 text-sm font-medium hover:bg-zinc-50"
                            href={site.contact.whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            WhatsApp
                          </a>
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-zinc-600">
                      Contacto por confirmar.
                    </p>
                  )}
                </section>
              );

            default:
              return null;
          }
        })}

        <section className="mt-10 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 text-xs leading-5 text-zinc-600">
          <p className="font-medium text-zinc-900">Notas de arquitectura (MVP)</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Esta vista es pública (Next.js) y en producción se sirve con SSR/ISR
              para SEO, OG y performance.
            </li>
            <li>
              El contenido vendrá desde Spring Boot vía endpoint público por <code>slug</code>.
            </li>
            <li>
              El dashboard (Angular) administra módulos/orden/config y guarda en DB.
            </li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto w-full max-w-3xl px-5 py-8 text-center text-xs text-zinc-500">
          <p>
            Creado con SitioPrincipal ·{" "}
            <Link href="/pricing" className="underline underline-offset-4">
              planes
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
