import { MOCK_RSVP_CONFIGS, MOCK_SITES } from "@/data/weddings";
import type { WeddingRsvpPublicConfig, WeddingSitePublic } from "@/types/wedding";

// Fase 1 (MVP): lee desde datos mock locales.
// Fase 2 (Spring Boot): reemplazar el cuerpo de cada función por:
//   const res = await fetch(`${process.env.API_URL}/public/wedding-sites/${slug}`, { next: { revalidate: 60 } });
//   if (!res.ok) return null;
//   return res.json();

export async function getWeddingSite(slug: string): Promise<WeddingSitePublic | null> {
  return MOCK_SITES[slug] ?? null;
}

export async function getRsvpConfig(slug: string): Promise<WeddingRsvpPublicConfig | null> {
  return MOCK_RSVP_CONFIGS[slug] ?? null;
}
