import { z } from "zod";
import { WEBSITE_SCHEMA_VERSION, type FontFamilyKey, type Website } from "@/types";

const FONT_FAMILIES: readonly [FontFamilyKey, ...FontFamilyKey[]] = [
  "Playfair Display",
  "Cormorant Garamond",
  "Bodoni Moda",
  "Lora",
  "Lato",
  "Inter",
  "DM Sans",
  "Montserrat",
  "Nunito Sans",
  "Plus Jakarta Sans",
];

const hexColorSchema = z
  .string()
  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Must be a valid hex color");

export const imageRefSchema = z.object({
  source: z.enum(["url", "media"]),
  value: z.string().min(1),
  alt: z.string(),
  objectPosition: z.string().optional(),
});

export const heroSectionSchema = z.object({
  id: z.string().min(1),
  type: z.literal("hero"),
  label: z.string().min(1),
  visible: z.boolean(),
  content: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    buttonText: z.string(),
    buttonHref: z.string(),
    image: imageRefSchema.nullable(),
  }),
  settings: z.object({
    variant: z.enum(["centered", "split", "editorial", "cinematic", "minimal"]),
    overlayOpacity: z.number().min(0).max(0.85),
    alignment: z.enum(["left", "center", "right"]),
    fullHeight: z.boolean(),
  }),
});

export const aboutSectionSchema = z.object({
  id: z.string().min(1),
  type: z.literal("about"),
  label: z.string().min(1),
  visible: z.boolean(),
  content: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    secondaryDescription: z.string(),
    signature: z.string(),
    image: imageRefSchema.nullable(),
  }),
  settings: z.object({
    variant: z.enum(["split-left", "split-right", "centered", "editorial"]),
    showSignature: z.boolean(),
  }),
});

export const galleryItemSchema = z.object({
  id: z.string().min(1),
  image: imageRefSchema,
  caption: z.string(),
  category: z.string(),
});

export const gallerySectionSchema = z.object({
  id: z.string().min(1),
  type: z.literal("gallery"),
  label: z.string().min(1),
  visible: z.boolean(),
  content: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    items: z.array(galleryItemSchema),
  }),
  settings: z.object({
    variant: z.enum(["grid", "masonry", "editorial", "strip"]),
    columns: z.union([z.literal(2), z.literal(3), z.literal(4)]),
    showCaptions: z.boolean(),
    aspectRatio: z.enum(["square", "portrait", "landscape", "natural"]),
  }),
});

export const serviceItemSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  price: z.string(),
  description: z.string(),
  features: z.array(z.string()),
  image: imageRefSchema.nullable(),
});

export const servicesSectionSchema = z.object({
  id: z.string().min(1),
  type: z.literal("services"),
  label: z.string().min(1),
  visible: z.boolean(),
  content: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    items: z.array(serviceItemSchema),
  }),
  settings: z.object({
    variant: z.enum(["cards", "list", "editorial"]),
    showPrices: z.boolean(),
  }),
});

export const testimonialItemSchema = z.object({
  id: z.string().min(1),
  quote: z.string(),
  author: z.string(),
  role: z.string(),
  avatar: imageRefSchema.nullable(),
});

export const testimonialsSectionSchema = z.object({
  id: z.string().min(1),
  type: z.literal("testimonials"),
  label: z.string().min(1),
  visible: z.boolean(),
  content: z.object({
    eyebrow: z.string(),
    title: z.string(),
    items: z.array(testimonialItemSchema),
  }),
  settings: z.object({
    variant: z.enum(["cards", "featured", "minimal"]),
    showAvatars: z.boolean(),
  }),
});

export const socialLinkSchema = z.object({
  platform: z.enum(["instagram", "pinterest", "facebook", "behance", "website"]),
  url: z.string(),
  label: z.string(),
});

export const contactSectionSchema = z.object({
  id: z.string().min(1),
  type: z.literal("contact"),
  label: z.string().min(1),
  visible: z.boolean(),
  content: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    availabilityNote: z.string(),
    socialLinks: z.array(socialLinkSchema),
  }),
  settings: z.object({
    variant: z.enum(["split", "centered", "minimal"]),
    showAvailability: z.boolean(),
    showSocialLinks: z.boolean(),
  }),
});

export const websiteSectionSchema = z.discriminatedUnion("type", [
  heroSectionSchema,
  aboutSectionSchema,
  gallerySectionSchema,
  servicesSectionSchema,
  testimonialsSectionSchema,
  contactSectionSchema,
]);

export const websiteThemeSchema = z.object({
  primaryColor: hexColorSchema,
  backgroundColor: hexColorSchema,
  surfaceColor: hexColorSchema,
  textColor: hexColorSchema,
  mutedTextColor: hexColorSchema,
  accentColor: hexColorSchema,
  headingFont: z.enum(FONT_FAMILIES),
  bodyFont: z.enum(FONT_FAMILIES),
  borderRadius: z.enum(["none", "subtle", "rounded"]),
});

export const websiteSchema = z.object({
  schemaVersion: z.number().int().min(1).max(WEBSITE_SCHEMA_VERSION),
  id: z.string().min(1),
  templateId: z.string().min(1),
  name: z.string().min(1).max(120),
  photographerName: z.string().max(120),
  theme: websiteThemeSchema,
  sections: z.array(websiteSectionSchema),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export interface ValidationOutcome<T> {
  readonly success: boolean;
  readonly data?: T;
  readonly error?: string;
}

export function validateWebsite(input: unknown): ValidationOutcome<Website> {
  const parsed = websiteSchema.safeParse(input);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    const path = firstIssue?.path.join(".") || "project";
    return {
      success: false,
      error: `Invalid project data at "${path}": ${firstIssue?.message ?? "schema mismatch"}`,
    };
  }
  return { success: true, data: parsed.data as Website };
}
