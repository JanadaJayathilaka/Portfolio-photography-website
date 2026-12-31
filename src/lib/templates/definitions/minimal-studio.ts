import type { TemplateDefinition } from "@/types";

export const minimalStudioTemplate: TemplateDefinition = {
  id: "minimal-studio",
  name: "Minimal Studio",
  tagline: "Gallery-white precision, clean grids, and restrained modern typography.",
  description:
    "A crisp, architectural portfolio crafted for studio portrait, branding, and architectural photographers who value clarity and structured presentation.",
  category: "portrait",
  audience: "Portrait & Studio Photographers",
  previewImage:
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1400&q=85",
  photographerName: "Nora Lind Studio",
  badgeColor: "#141414",
  theme: {
    primaryColor: "#141414",
    backgroundColor: "#FFFFFF",
    surfaceColor: "#F6F6F5",
    textColor: "#141414",
    mutedTextColor: "#6B6B68",
    accentColor: "#404040",
    headingFont: "DM Sans",
    bodyFont: "Plus Jakarta Sans",
    borderRadius: "none",
  },
  sections: [
    {
      id: "ms-hero",
      type: "hero",
      label: "Hero",
      visible: true,
      content: {
        eyebrow: "PORTRAIT & COMMERCIAL STUDIO",
        title: "Honest Portraits. Quiet Architecture.",
        subtitle:
          "Studio-lit portraits, founder headshots, and minimalist brand imagery produced in Copenhagen and Stockholm.",
        buttonText: "View Selected Work",
        buttonHref: "#gallery",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1600&q=85",
          alt: "Clean minimalist studio portrait in soft diffused lighting",
          objectPosition: "50% 20%",
        },
      },
      settings: {
        variant: "minimal",
        overlayOpacity: 0.15,
        alignment: "left",
        fullHeight: false,
      },
    },
    {
      id: "ms-about",
      type: "about",
      label: "About",
      visible: true,
      content: {
        eyebrow: "STUDIO ETHOS",
        title: "Stripping Back Everything That Distracts",
        description:
          "Founded by Nora Lind in 2019, our daylight studio focuses on clarity, posture, and tonal restraint. Every session is art-directed collaboratively so your imagery feels effortless and unmistakable.",
        secondaryDescription:
          "Clients include independent architects, design studios, publishers, and cultural institutions across Northern Europe.",
        signature: "Nora Lind",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
          alt: "Minimalist monochrome portrait study",
          objectPosition: "50% 20%",
        },
      },
      settings: {
        variant: "centered",
        showSignature: false,
      },
    },
    {
      id: "ms-gallery",
      type: "gallery",
      label: "Gallery",
      visible: true,
      content: {
        eyebrow: "ARCHIVE 2024–2026",
        title: "Selected Studio Work",
        subtitle: "Portraits, creative direction, and spatial studies.",
        items: [
          {
            id: "ms-g1",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
              alt: "Editorial male portrait in neutral tones",
            },
            caption: "Soren — Architect Portrait",
            category: "Portrait",
          },
          {
            id: "ms-g2",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85",
              alt: "Natural daylight studio headshot",
            },
            caption: "Freja — Ceramicist",
            category: "Portrait",
          },
          {
            id: "ms-g3",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
              alt: "Crisp studio portrait with directional shadow",
            },
            caption: "Lukas — Creative Director",
            category: "Studio",
          },
          {
            id: "ms-g4",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85",
              alt: "Contemporary studio fashion portrait",
            },
            caption: "Klara — Editorial Lookbook",
            category: "Editorial",
          },
          {
            id: "ms-g5",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
              alt: "Warm natural studio portrait",
            },
            caption: "Maja — Founder Series",
            category: "Branding",
          },
          {
            id: "ms-g6",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=900&q=85",
              alt: "Minimal outdoor urban portrait",
            },
            caption: "Jonas — Musician Press",
            category: "Press",
          },
        ],
      },
      settings: {
        variant: "grid",
        columns: 3,
        showCaptions: true,
        aspectRatio: "square",
      },
    },
    {
      id: "ms-services",
      type: "services",
      label: "Services",
      visible: true,
      content: {
        eyebrow: "SESSIONS & PACKAGES",
        title: "Studio Offerings",
        subtitle:
          "Transparent, tailored packages for individuals, founders, and design-led brands.",
        items: [
          {
            id: "ms-s1",
            title: "Individual Portrait Session",
            price: "$650",
            description:
              "A calm 90-minute daylight studio session crafted for artists, authors, and executives.",
            features: [
              "90-minute studio shoot",
              "Wardrobe & lighting direction",
              "15 retouched high-res finals",
            ],
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
              alt: "Individual portrait package",
            },
          },
          {
            id: "ms-s2",
            title: "Brand & Founder Editorial",
            price: "$1,850",
            description:
              "Half-day creative production covering portraits, workspace details, and press-ready assets.",
            features: [
              "Pre-production moodboard",
              "4-hour studio or on-location shoot",
              "45 color-graded commercial files",
            ],
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
              alt: "Brand editorial session",
            },
          },
          {
            id: "ms-s3",
            title: "Full-Day Campaign",
            price: "$3,400",
            description:
              "End-to-end campaign photography with art direction, tethering, and full licensing.",
            features: [
              "Full-day production & lighting crew",
              "Live client tethering review",
              "80+ retouched deliverables",
            ],
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
              alt: "Full-day campaign shoot",
            },
          },
        ],
      },
      settings: {
        variant: "cards",
        showPrices: true,
      },
    },
    {
      id: "ms-contact",
      type: "contact",
      label: "Contact",
      visible: true,
      content: {
        eyebrow: "BOOK A SESSION",
        title: "Start a Conversation",
        description:
          "Share your project scope, preferred dates, and intended usage. Studio tours available by appointment.",
        email: "booking@noralind.dk",
        phone: "+45 32 14 88 20",
        location: "Bredgade 45, Copenhagen",
        availabilityNote: "Studio open Tuesday through Saturday.",
        socialLinks: [
          { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
          { platform: "behance", url: "https://behance.net", label: "Behance" },
          { platform: "website", url: "https://unsplash.com", label: "Journal" },
        ],
      },
      settings: {
        variant: "centered",
        showAvailability: true,
        showSocialLinks: true,
      },
    },
  ],
};
