import type { Demo, Plan, WeddingRsvpPublicConfig, WeddingSitePublic } from "@/types/wedding";

export const MOCK_SITES: Record<string, WeddingSitePublic> = {
  demo: {
    slug: "demo",
    coupleNames: "Camila & Diego",
    dateISO: "2026-10-18T18:00:00-04:00",
    city: "Santiago, CL",
    heroPhotoUrl: undefined,
    message:
      "Estamos muy felices de compartir este momento contigo. Aquí encontrarás toda la información del evento y podrás confirmar tu asistencia.",
    location: {
      name: "Casa de Campo",
      address: "Av. Ejemplo 1234, Santiago",
      googleMapsUrl: "https://maps.google.com/?q=-33.45,-70.66",
    },
    dressCode: "Formal / tonos neutros",
    itinerary: [
      { time: "18:00", title: "Ceremonia" },
      { time: "19:00", title: "Cóctel", description: "Brindis y fotos" },
      { time: "21:00", title: "Fiesta" },
    ],
    gallery: [
      { id: "1", url: "https://picsum.photos/seed/wed1/1200/900", alt: "Foto 1" },
      { id: "2", url: "https://picsum.photos/seed/wed2/1200/900", alt: "Foto 2" },
      { id: "3", url: "https://picsum.photos/seed/wed3/1200/900", alt: "Foto 3" },
      { id: "4", url: "https://picsum.photos/seed/wed4/1200/900", alt: "Foto 4" },
      { id: "5", url: "https://picsum.photos/seed/wed5/1200/900", alt: "Foto 5" },
      { id: "6", url: "https://picsum.photos/seed/wed6/1200/900", alt: "Foto 6" },
    ],
    contact: {
      name: "Camila",
      whatsappUrl: "https://wa.me/56900000000",
    },
    settings: { isPublished: true, rsvpEnabled: true },
    modules: [
      { key: "hero", enabled: true, order: 10 },
      { key: "countdown", enabled: true, order: 20 },
      { key: "message", enabled: true, order: 30 },
      { key: "location", enabled: true, order: 40 },
      { key: "gallery", enabled: true, order: 50 },
      { key: "dresscode", enabled: true, order: 60 },
      { key: "rsvp", enabled: true, order: 70 },
      { key: "itinerary", enabled: true, order: 80 },
      { key: "contact", enabled: true, order: 90 },
    ],
  },
  "lucia-martin": {
    slug: "lucia-martin",
    coupleNames: "Lucía & Martín",
    dateISO: "2026-11-07T19:30:00-04:00",
    city: "Viña del Mar, CL",
    message: "Gracias por acompañarnos. Aquí está todo lo necesario para el día.",
    location: {
      name: "Mirador del Mar",
      address: "Camino Costero 99, Viña del Mar",
      googleMapsUrl: "https://maps.google.com/?q=-33.01,-71.55",
    },
    dressCode: "Cocktail / sin blanco",
    itinerary: [
      { time: "19:30", title: "Ceremonia" },
      { time: "20:30", title: "Cena" },
      { time: "22:30", title: "Baile" },
    ],
    gallery: [
      { id: "1", url: "https://picsum.photos/seed/wed7/1200/900", alt: "Foto 1" },
      { id: "2", url: "https://picsum.photos/seed/wed8/1200/900", alt: "Foto 2" },
      { id: "3", url: "https://picsum.photos/seed/wed9/1200/900", alt: "Foto 3" },
    ],
    contact: { name: "Martín", email: "contacto@ejemplo.com" },
    settings: { isPublished: true, rsvpEnabled: true },
    modules: [
      { key: "hero", enabled: true, order: 10 },
      { key: "countdown", enabled: true, order: 20 },
      { key: "message", enabled: true, order: 30 },
      { key: "location", enabled: true, order: 40 },
      { key: "itinerary", enabled: true, order: 50 },
      { key: "dresscode", enabled: true, order: 60 },
      { key: "gallery", enabled: true, order: 70 },
      { key: "rsvp", enabled: true, order: 80 },
      { key: "contact", enabled: true, order: 90 },
    ],
  },
  "vale-jose": {
    slug: "vale-jose",
    coupleNames: "Vale & José",
    dateISO: "2027-01-24T17:00:00-04:00",
    city: "Valparaíso, CL",
    message: "Lo más importante: que estés ahí. Confirma tu asistencia abajo.",
    location: {
      name: "Club Puerto",
      address: "Muelle 12, Valparaíso",
      googleMapsUrl: "https://maps.google.com/?q=-33.04,-71.62",
    },
    dressCode: "Smart casual",
    gallery: [{ id: "1", url: "https://picsum.photos/seed/wed10/1200/900" }],
    contact: { name: "Vale", phone: "+56 9 1111 1111" },
    settings: { isPublished: true, rsvpEnabled: true },
    modules: [
      { key: "hero", enabled: true, order: 10 },
      { key: "message", enabled: true, order: 20 },
      { key: "location", enabled: true, order: 30 },
      { key: "dresscode", enabled: true, order: 40 },
      { key: "gallery", enabled: true, order: 50 },
      { key: "rsvp", enabled: true, order: 60 },
      { key: "contact", enabled: true, order: 70 },
    ],
  },
};

export const MOCK_RSVP_CONFIGS: Record<string, WeddingRsvpPublicConfig> = {
  demo: {
    slug: "demo",
    coupleNames: "Camila & Diego",
    isPublished: true,
    rsvpEnabled: true,
    eventDateISO: "2026-10-18T18:00:00-04:00",
  },
  "lucia-martin": {
    slug: "lucia-martin",
    coupleNames: "Lucía & Martín",
    isPublished: true,
    rsvpEnabled: true,
    eventDateISO: "2026-11-07T19:30:00-04:00",
  },
  "vale-jose": {
    slug: "vale-jose",
    coupleNames: "Vale & José",
    isPublished: true,
    rsvpEnabled: true,
    eventDateISO: "2027-01-24T17:00:00-04:00",
  },
};

export const DEMOS: Demo[] = [
  {
    slug: "demo",
    title: "Camila & Diego",
    subtitle: "Elegante, minimalista, RSVP activo",
    tags: ["MVP", "RSVP", "Galería"],
  },
  {
    slug: "lucia-martin",
    title: "Lucía & Martín",
    subtitle: "Evento al atardecer, foco en ubicación y cronograma",
    tags: ["Ubicación", "Itinerario", "Dress code"],
  },
  {
    slug: "vale-jose",
    title: "Vale & José",
    subtitle: "Estilo moderno, portada fuerte y mensaje corto",
    tags: ["Portada", "Mensaje", "Mobile-first"],
  },
];

export const PLANS: Plan[] = [
  {
    id: "basic",
    name: "Básico",
    price: "CLP 19.990",
    note: "Pago único",
    features: [
      "1 web pública (slug)",
      "Módulos esenciales (portada, fecha, ubicación, dress code)",
      "RSVP básico (sí/no)",
      "Galería (hasta 30 fotos)",
      "Soporte por email",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    price: "CLP 34.990",
    note: "Pago único",
    featured: true,
    features: [
      "Todo lo del Básico",
      "Galería (hasta 120 fotos)",
      "Itinerario / cronograma",
      "Invitados + export CSV (MVP)",
      "Open Graph con imagen dinámica",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "CLP 59.990",
    note: "Pago único",
    features: [
      "Todo lo del Plus",
      "RSVP con acompañantes (futuro)",
      "Dominio personalizado (futuro)",
      "Branding removido (futuro)",
      "Soporte prioritario",
    ],
  },
];
