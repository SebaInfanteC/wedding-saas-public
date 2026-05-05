export type WeddingModuleKey =
  | "hero"
  | "countdown"
  | "message"
  | "location"
  | "gallery"
  | "dresscode"
  | "rsvp"
  | "itinerary"
  | "contact";

export type WeddingModule = {
  key: WeddingModuleKey;
  enabled: boolean;
  order: number;
};

export type WeddingSitePublic = {
  slug: string;
  coupleNames: string;
  dateISO: string;
  city?: string;
  heroPhotoUrl?: string;
  message?: string;
  location?: {
    name: string;
    address: string;
    lat?: number;
    lng?: number;
    googleMapsUrl?: string;
  };
  dressCode?: string;
  itinerary?: Array<{ time: string; title: string; description?: string }>;
  gallery?: Array<{ id: string; url: string; alt?: string }>;
  contact?: { name: string; phone?: string; email?: string; whatsappUrl?: string };
  settings: {
    isPublished: boolean;
    rsvpEnabled: boolean;
  };
  modules: WeddingModule[];
};

export type WeddingRsvpPublicConfig = {
  slug: string;
  coupleNames: string;
  isPublished: boolean;
  rsvpEnabled: boolean;
  eventDateISO: string;
};

export type RsvpStatus = "yes" | "no";

export type Plan = {
  id: string;
  name: string;
  price: string;
  note: string;
  featured?: boolean;
  features: string[];
};

export type Demo = {
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
};
