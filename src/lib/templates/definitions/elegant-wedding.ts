import type { TemplateDefinition } from "@/types";

export const elegantWeddingTemplate: TemplateDefinition = {
  id: "elegant-wedding",
  name: "Elegant Wedding",
  tagline: "Ivory tones, editorial serif typography, and timeless romance.",
  description:
    "Designed for fine-art wedding and destination photographers who tell intimate love stories with airy negative space and refined typography.",
  category: "wedding",
  audience: "Wedding & Event Photographers",
  previewImage:
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
  photographerName: "Clara Bennett Photography",
  badgeColor: "#8C725A",
  theme: {
    primaryColor: "#8C725A",
    backgroundColor: "#FAF8F5",
    surfaceColor: "#F2ECE4",
    textColor: "#292521",
    mutedTextColor: "#756B61",
    accentColor: "#B89B7D",
    headingFont: "Playfair Display",
    bodyFont: "Lato",
    borderRadius: "subtle",
  },
  sections: [
    {
      id: "ew-hero",
      type: "hero",
      label: "Hero",
      visible: true,
      content: {
        eyebrow: "FINE ART WEDDING PHOTOGRAPHY",
        title: "Timeless Stories Told in Natural Light",
        subtitle:
          "Documenting intimate weddings and destination celebrations across Tuscany, Provence, and the Pacific Coast.",
        buttonText: "Explore Galleries",
        buttonHref: "#gallery",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85",
          alt: "Bride and groom walking hand in hand through sunlit vineyard",
          objectPosition: "50% 35%",
        },
      },
      settings: {
        variant: "centered",
        overlayOpacity: 0.36,
        alignment: "center",
        fullHeight: true,
      },
    },
    {
      id: "ew-about",
      type: "about",
      label: "About",
      visible: true,
      content: {
        eyebrow: "THE PHOTOGRAPHER",
        title: "Heirloom Imagery Crafted With Quiet Intention",
        description:
          "I believe the most unforgettable wedding photographs are the unscripted glances — the quiet breath before walking down the aisle, the laughter during golden hour, the warmth of everyone you love gathered in one room.",
        secondaryDescription:
          "Working on both medium-format film and digital, I take on only eighteen weddings per year so every couple receives an unhurried, deeply personal experience.",
        signature: "Clara Bennett",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85",
          alt: "Editorial bridal portrait in soft morning light",
          objectPosition: "50% 25%",
        },
      },
      settings: {
        variant: "split-left",
        showSignature: true,
      },
    },
    {
      id: "ew-gallery",
      type: "gallery",
      label: "Gallery",
      visible: true,
      content: {
        eyebrow: "SELECTED CELEBRATIONS",
        title: "Recent Love Stories",
        subtitle:
          "A curated collection of intimate ceremonies, coastal elopements, and candlelit receptions.",
        items: [
          {
            id: "ew-g1",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1100&q=85",
              alt: "Wedding couple embracing during sunset portrait",
            },
            caption: "Sienna & Matteo — Lake Como",
            category: "Destination",
          },
          {
            id: "ew-g2",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1100&q=85",
              alt: "Bridal bouquet with white garden roses and silk ribbon",
            },
            caption: "Eleanor & James — Napa Valley",
            category: "Editorial",
          },
          {
            id: "ew-g3",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1100&q=85",
              alt: "Outdoor wedding ceremony surrounded by olive trees",
            },
            caption: "Camille & Henri — Provence",
            category: "Estate",
          },
          {
            id: "ew-g4",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&w=1100&q=85",
              alt: "Couple walking down cobblestone street in wedding attire",
            },
            caption: "Hannah & Noah — Charleston",
            category: "Classic",
          },
          {
            id: "ew-g5",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1100&q=85",
              alt: "Candlelit wedding reception table with linen and florals",
            },
            caption: "Amelie & Lucas — Amalfi",
            category: "Reception",
          },
          {
            id: "ew-g6",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1100&q=85",
              alt: "First dance under warm string lights",
            },
            caption: "Sofia & Daniel — Big Sur",
            category: "Elopement",
          },
        ],
      },
      settings: {
        variant: "editorial",
        columns: 3,
        showCaptions: true,
        aspectRatio: "portrait",
      },
    },
    {
      id: "ew-testimonials",
      type: "testimonials",
      label: "Testimonials",
      visible: true,
      content: {
        eyebrow: "KIND WORDS",
        title: "From Our Couples",
        items: [
          {
            id: "ew-t1",
            quote:
              "Opening our gallery felt like reliving the entire weekend in slow motion. Clara captured the exact warmth, tenderness, and beauty of our wedding without ever feeling intrusive.",
            author: "Sienna & Matteo",
            role: "Villa Balbianello, Lake Como",
            avatar: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=300&q=80",
              alt: "Sienna and Matteo",
            },
          },
          {
            id: "ew-t2",
            quote:
              "Every single frame looks like it belongs in an art book. Our families still talk about how calm and effortless Clara made everyone feel.",
            author: "Eleanor & James",
            role: "Meadowood, Napa Valley",
            avatar: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=300&q=80",
              alt: "Eleanor and James",
            },
          },
        ],
      },
      settings: {
        variant: "featured",
        showAvatars: true,
      },
    },
    {
      id: "ew-contact",
      type: "contact",
      label: "Contact",
      visible: true,
      content: {
        eyebrow: "INQUIRE",
        title: "Let's Tell Your Story",
        description:
          "Tell me about your celebration, your venue, and the atmosphere you're envisioning. I respond to all inquiries within 48 hours with a tailored investment guide.",
        email: "hello@clarabennett.studio",
        phone: "+1 (415) 555-0192",
        location: "San Francisco & Worldwide",
        availabilityNote: "Now booking remaining 2026 & 2027 dates.",
        socialLinks: [
          { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
          { platform: "pinterest", url: "https://pinterest.com", label: "Pinterest" },
        ],
      },
      settings: {
        variant: "split",
        showAvailability: true,
        showSocialLinks: true,
      },
    },
  ],
};
