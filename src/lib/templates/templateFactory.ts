import {
  WEBSITE_SCHEMA_VERSION,
  type SectionType,
  type TemplateDefinition,
  type Website,
  type WebsiteSection,
} from "@/types";
import { templateRegistry } from "./templateRegistry";

function generateId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/**
 * Creates a fresh, isolated Website project by deep-cloning an immutable template definition.
 * Never mutates the source template.
 */
export function createProjectFromTemplate(
  template: TemplateDefinition,
  customName?: string
): Website {
  const now = Date.now();
  const clonedTheme = deepClone(template.theme);
  const clonedSections: WebsiteSection[] = template.sections.map((section) => ({
    ...deepClone(section),
    id: generateId(`sec-${section.type}`),
  }));

  return {
    schemaVersion: WEBSITE_SCHEMA_VERSION,
    id: generateId("proj"),
    templateId: template.id,
    name: customName?.trim() || `${template.name} Portfolio`,
    photographerName: template.photographerName,
    theme: clonedTheme,
    sections: clonedSections,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Resets an existing project back to its original template defaults while preserving
 * the project ID and creation timestamp.
 */
export function resetProjectToTemplate(currentWebsite: Website): Website | null {
  const template = templateRegistry.getById(currentWebsite.templateId);
  if (!template) return null;

  const fresh = createProjectFromTemplate(template, currentWebsite.name);
  return {
    ...fresh,
    id: currentWebsite.id,
    createdAt: currentWebsite.createdAt,
    updatedAt: Date.now(),
  };
}

/**
 * Factory for adding new supported sections to any project.
 */
export function createDefaultSection(type: SectionType): WebsiteSection {
  const id = generateId(`sec-${type}`);

  switch (type) {
    case "hero":
      return {
        id,
        type: "hero",
        label: "Hero",
        visible: true,
        content: {
          eyebrow: "PHOTOGRAPHY PORTFOLIO",
          title: "Capturing Unforgettable Light",
          subtitle:
            "Fine art photography crafted with intention, warmth, and timeless composition.",
          buttonText: "Explore Work",
          buttonHref: "#gallery",
          image: {
            source: "url",
            value:
              "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85",
            alt: "Hero photography showcase",
            objectPosition: "50% 40%",
          },
        },
        settings: {
          variant: "centered",
          overlayOpacity: 0.35,
          alignment: "center",
          fullHeight: true,
        },
      };

    case "about":
      return {
        id,
        type: "about",
        label: "About",
        visible: true,
        content: {
          eyebrow: "ABOUT THE STUDIO",
          title: "Visual Storytelling With Heart",
          description:
            "Share your creative philosophy, your approach to working with clients, and what draws you behind the lens.",
          secondaryDescription:
            "Based locally and available for travel commissions worldwide.",
          signature: "Your Name",
          image: {
            source: "url",
            value:
              "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=85",
            alt: "Photographer studio portrait",
            objectPosition: "50% 25%",
          },
        },
        settings: {
          variant: "split-left",
          showSignature: true,
        },
      };

    case "gallery":
      return {
        id,
        type: "gallery",
        label: "Gallery",
        visible: true,
        content: {
          eyebrow: "PORTFOLIO",
          title: "Selected Works",
          subtitle: "A curated collection of recent commissions and personal series.",
          items: [
            {
              id: generateId("item"),
              image: {
                source: "url",
                value:
                  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
                alt: "Selected photograph 1",
              },
              caption: "Golden Hour Study",
              category: "Editorial",
            },
            {
              id: "item-2-" + id,
              image: {
                source: "url",
                value:
                  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=85",
                alt: "Selected photograph 2",
              },
              caption: "Morning Mist",
              category: "Landscape",
            },
            {
              id: "item-3-" + id,
              image: {
                source: "url",
                value:
                  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85",
                alt: "Selected photograph 3",
              },
              caption: "Studio Portrait",
              category: "Portrait",
            },
          ],
        },
        settings: {
          variant: "grid",
          columns: 3,
          showCaptions: true,
          aspectRatio: "portrait",
        },
      };

    case "services":
      return {
        id,
        type: "services",
        label: "Services",
        visible: true,
        content: {
          eyebrow: "INVESTMENT",
          title: "Photography Collections",
          subtitle: "Thoughtfully tailored packages for every kind of story.",
          items: [
            {
              id: generateId("srv"),
              title: "Signature Session",
              price: "$750",
              description:
                "Two-hour portrait or editorial shoot with guided styling and curated gallery delivery.",
              features: [
                "2-hour photography session",
                "Location & wardrobe planning",
                "40 edited high-resolution images",
              ],
              image: null,
            },
            {
              id: generateId("srv"),
              title: "Full-Day Coverage",
              price: "$2,800",
              description:
                "Complete documentary coverage from morning preparations to evening celebration.",
              features: [
                "8 hours of coverage",
                "Online client gallery",
                "Heirloom print credit included",
              ],
              image: null,
            },
          ],
        },
        settings: {
          variant: "cards",
          showPrices: true,
        },
      };

    case "testimonials":
      return {
        id,
        type: "testimonials",
        label: "Testimonials",
        visible: true,
        content: {
          eyebrow: "CLIENT REVIEWS",
          title: "Kind Words",
          items: [
            {
              id: generateId("test"),
              quote:
                "Every photograph feels effortless, honest, and luminous. We couldn't have imagined a better experience from start to finish.",
              author: "Claire & Sam",
              role: "Editorial Session",
              avatar: null,
            },
          ],
        },
        settings: {
          variant: "cards",
          showAvatars: true,
        },
      };

    case "contact":
      return {
        id,
        type: "contact",
        label: "Contact",
        visible: true,
        content: {
          eyebrow: "GET IN TOUCH",
          title: "Let's Create Something Timeless",
          description:
            "Have a date or creative project in mind? Reach out with the details and I'll reply within 48 hours.",
          email: "hello@yourstudio.com",
          phone: "+1 (555) 234-5678",
          location: "Available Worldwide",
          availabilityNote: "Now accepting 2026 & 2027 bookings.",
          socialLinks: [
            { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
            { platform: "pinterest", url: "https://pinterest.com", label: "Pinterest" },
          ],
        },
        settings: {
          variant: "centered",
          showAvailability: true,
          showSocialLinks: true,
        },
      };
  }
}
