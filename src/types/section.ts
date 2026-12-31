/**
 * Image reference stored inside section content.
 * Never embeds base64 blobs: either points to a curated external URL
 * or an IndexedDB media asset ID.
 */
export interface ImageRef {
  readonly source: "url" | "media";
  readonly value: string;
  readonly alt: string;
  readonly objectPosition?: string;
}

export type SectionType =
  | "hero"
  | "about"
  | "gallery"
  | "services"
  | "testimonials"
  | "contact";

export type HeroVariant =
  | "centered"
  | "split"
  | "editorial"
  | "cinematic"
  | "minimal";

export interface HeroContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly buttonText: string;
  readonly buttonHref: string;
  readonly image: ImageRef | null;
}

export interface HeroSettings {
  readonly variant: HeroVariant;
  readonly overlayOpacity: number;
  readonly alignment: "left" | "center" | "right";
  readonly fullHeight: boolean;
}

export type AboutVariant = "split-left" | "split-right" | "centered" | "editorial";

export interface AboutContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly secondaryDescription: string;
  readonly signature: string;
  readonly image: ImageRef | null;
}

export interface AboutSettings {
  readonly variant: AboutVariant;
  readonly showSignature: boolean;
}

export type GalleryVariant = "grid" | "masonry" | "editorial" | "strip";

export interface GalleryItem {
  readonly id: string;
  readonly image: ImageRef;
  readonly caption: string;
  readonly category: string;
}

export interface GalleryContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly items: readonly GalleryItem[];
}

export interface GallerySettings {
  readonly variant: GalleryVariant;
  readonly columns: 2 | 3 | 4;
  readonly showCaptions: boolean;
  readonly aspectRatio: "square" | "portrait" | "landscape" | "natural";
}

export type ServicesVariant = "cards" | "list" | "editorial";

export interface ServiceItem {
  readonly id: string;
  readonly title: string;
  readonly price: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly image: ImageRef | null;
}

export interface ServicesContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly items: readonly ServiceItem[];
}

export interface ServicesSettings {
  readonly variant: ServicesVariant;
  readonly showPrices: boolean;
}

export type TestimonialsVariant = "cards" | "featured" | "minimal";

export interface TestimonialItem {
  readonly id: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly avatar: ImageRef | null;
}

export interface TestimonialsContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly items: readonly TestimonialItem[];
}

export interface TestimonialsSettings {
  readonly variant: TestimonialsVariant;
  readonly showAvatars: boolean;
}

export type ContactVariant = "split" | "centered" | "minimal";

export interface SocialLink {
  readonly platform: "instagram" | "pinterest" | "facebook" | "behance" | "website";
  readonly url: string;
  readonly label: string;
}

export interface ContactContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly email: string;
  readonly phone: string;
  readonly location: string;
  readonly availabilityNote: string;
  readonly socialLinks: readonly SocialLink[];
}

export interface ContactSettings {
  readonly variant: ContactVariant;
  readonly showAvailability: boolean;
  readonly showSocialLinks: boolean;
}

export interface BaseSection<TType extends SectionType, TContent, TSettings> {
  readonly id: string;
  readonly type: TType;
  readonly label: string;
  readonly visible: boolean;
  readonly content: TContent;
  readonly settings: TSettings;
}

export type HeroSection = BaseSection<"hero", HeroContent, HeroSettings>;
export type AboutSection = BaseSection<"about", AboutContent, AboutSettings>;
export type GallerySection = BaseSection<"gallery", GalleryContent, GallerySettings>;
export type ServicesSection = BaseSection<"services", ServicesContent, ServicesSettings>;
export type TestimonialsSection = BaseSection<
  "testimonials",
  TestimonialsContent,
  TestimonialsSettings
>;
export type ContactSection = BaseSection<"contact", ContactContent, ContactSettings>;

/**
 * Discriminated union of all supported photography website sections.
 */
export type WebsiteSection =
  | HeroSection
  | AboutSection
  | GallerySection
  | ServicesSection
  | TestimonialsSection
  | ContactSection;

export type SectionContentMap = {
  hero: HeroContent;
  about: AboutContent;
  gallery: GalleryContent;
  services: ServicesContent;
  testimonials: TestimonialsContent;
  contact: ContactContent;
};

export type SectionSettingsMap = {
  hero: HeroSettings;
  about: AboutSettings;
  gallery: GallerySettings;
  services: ServicesSettings;
  testimonials: TestimonialsSettings;
  contact: ContactSettings;
};
