import type { TemplateDefinition } from "@/types";

export const cinematicPortfolioTemplate: TemplateDefinition = {
  id: "cinematic-portfolio",
  name: "Cinematic Portfolio",
  tagline: "Obsidian dark canvas built for dramatic landscapes and expedition work.",
  description:
    "A moody, high-impact dark theme tailored for travel, adventure, and documentary photographers who want full-bleed visuals to command complete attention.",
  category: "travel",
  audience: "Travel & Adventure Photographers",
  previewImage:
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
  photographerName: "Marcus Vance",
  badgeColor: "#E2B778",
  theme: {
    primaryColor: "#E2B778",
    backgroundColor: "#0C0D10",
    surfaceColor: "#15171D",
    textColor: "#F4F2EE",
    mutedTextColor: "#9A9893",
    accentColor: "#D4A054",
    headingFont: "Cormorant Garamond",
    bodyFont: "Inter",
    borderRadius: "none",
  },
  sections: [
    {
      id: "cp-hero",
      type: "hero",
      label: "Hero",
      visible: true,
      content: {
        eyebrow: "EXPEDITION & DOCUMENTARY",
        title: "Chasing Light at the Edge of the Map",
        subtitle:
          "Visual essays from the Arctic Circle, Patagonia, and the high mountain passes of Central Asia.",
        buttonText: "View Portfolio",
        buttonHref: "#gallery",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85",
          alt: "Dramatic alpine mountain peaks shrouded in golden mist",
          objectPosition: "50% 45%",
        },
      },
      settings: {
        variant: "cinematic",
        overlayOpacity: 0.45,
        alignment: "left",
        fullHeight: true,
      },
    },
    {
      id: "cp-gallery",
      type: "gallery",
      label: "Portfolio",
      visible: true,
      content: {
        eyebrow: "FIELD ARCHIVE",
        title: "Selected Expeditions",
        subtitle:
          "Long-form documentary commissions and fine-art landscape editions captured in extreme environments.",
        items: [
          {
            id: "cp-g1",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85",
              alt: "Fog drifting over ancient mountain ridge at dawn",
            },
            caption: "Highlands at First Light — Scotland",
            category: "Landscape",
          },
          {
            id: "cp-g2",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85",
              alt: "Mirror lake reflection of snow-capped peaks at dusk",
            },
            caption: "Mirror Valley — Yosemite",
            category: "Wilderness",
          },
          {
            id: "cp-g3",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
              alt: "Starry Milky Way sky over rugged mountain silhouette",
            },
            caption: "Nocturne — Dolomites",
            category: "Night Sky",
          },
          {
            id: "cp-g4",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
              alt: "Winding fjord waters beneath steep dark cliffs",
            },
            caption: "Northern Fjords — Lofoten",
            category: "Arctic",
          },
          {
            id: "cp-g5",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=85",
              alt: "Moody twilight skyline from high vantage point",
            },
            caption: "After Dusk — Tokyo",
            category: "Urban",
          },
          {
            id: "cp-g6",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=85",
              alt: "Wind-swept desert dunes under dramatic shadows",
            },
            caption: "Red Silence — Namibia",
            category: "Desert",
          },
        ],
      },
      settings: {
        variant: "masonry",
        columns: 3,
        showCaptions: true,
        aspectRatio: "landscape",
      },
    },
    {
      id: "cp-about",
      type: "about",
      label: "About",
      visible: true,
      content: {
        eyebrow: "BEHIND THE LENS",
        title: "Patience, Altitude, and Unfiltered Atmosphere",
        description:
          "Over the past decade, my assignments have taken me across forty-two countries for editorial publications, conservation foundations, and outdoor brands.",
        secondaryDescription:
          "Whether bivouacking on a glacial ridge or documenting remote maritime communities, I chase the fleeting moments where weather, scale, and human resilience intersect.",
        signature: "Marcus Vance",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
          alt: "Lonely road winding toward dramatic horizon",
          objectPosition: "50% 50%",
        },
      },
      settings: {
        variant: "split-right",
        showSignature: false,
      },
    },
    {
      id: "cp-contact",
      type: "contact",
      label: "Contact",
      visible: true,
      content: {
        eyebrow: "COMMISSIONS & PRINTS",
        title: "Available for Global Assignments",
        description:
          "For editorial commissions, commercial expeditions, or signed archival pigment prints, reach out directly.",
        email: "studio@marcusvance.co",
        phone: "+44 20 7946 0821",
        location: "Reykjavik & London",
        availabilityNote: "Q3–Q4 2026 expedition calendar open.",
        socialLinks: [
          { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
          { platform: "behance", url: "https://behance.net", label: "Behance" },
        ],
      },
      settings: {
        variant: "minimal",
        showAvailability: true,
        showSocialLinks: true,
      },
    },
  ],
};
