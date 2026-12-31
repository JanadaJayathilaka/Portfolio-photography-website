import type { TemplateDefinition } from "@/types";

export const luxuryEditorialTemplate: TemplateDefinition = {
  id: "luxury-editorial",
  name: "Luxury Editorial",
  tagline: "High-contrast magazine typography and bold asymmetric fashion layouts.",
  description:
    "Inspired by print fashion monographs, pairing dramatic Bodoni display headlines with crisp asymmetric grids for fashion and commercial photographers.",
  category: "fashion",
  audience: "Fashion & Commercial Photographers",
  previewImage:
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85",
  photographerName: "Atelier Moreau",
  badgeColor: "#9E7B4F",
  theme: {
    primaryColor: "#1A1715",
    backgroundColor: "#F7F5F0",
    surfaceColor: "#ECE7DE",
    textColor: "#1A1715",
    mutedTextColor: "#6B6258",
    accentColor: "#9E7B4F",
    headingFont: "Bodoni Moda",
    bodyFont: "Montserrat",
    borderRadius: "none",
  },
  sections: [
    {
      id: "le-hero",
      type: "hero",
      label: "Hero",
      visible: true,
      content: {
        eyebrow: "PARIS · MILAN · NEW YORK",
        title: "Form, Shadow & Couture",
        subtitle:
          "Editorial campaigns, luxury beauty direction, and seasonal lookbooks for contemporary fashion houses.",
        buttonText: "View Campaigns",
        buttonHref: "#gallery",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=85",
          alt: "High-fashion editorial portrait in tailored silhouette",
          objectPosition: "50% 20%",
        },
      },
      settings: {
        variant: "editorial",
        overlayOpacity: 0.28,
        alignment: "left",
        fullHeight: true,
      },
    },
    {
      id: "le-gallery",
      type: "gallery",
      label: "Portfolio",
      visible: true,
      content: {
        eyebrow: "ISSUE NO. 14",
        title: "Selected Campaigns",
        subtitle:
          "Commissioned stories across luxury ready-to-wear, jewelry, and print editorials.",
        items: [
          {
            id: "le-g1",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85",
              alt: "Editorial fashion lookbook in bold color",
            },
            caption: "Maison Valois — Autumn/Winter",
            category: "Campaign",
          },
          {
            id: "le-g2",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85",
              alt: "High-fashion outdoor silhouette at golden hour",
            },
            caption: "Riviera — Resort Editorial",
            category: "Editorial",
          },
          {
            id: "le-g3",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
              alt: "Street style luxury fashion campaign",
            },
            caption: "Rue Saint-Honoré — Press",
            category: "Commercial",
          },
          {
            id: "le-g4",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85",
              alt: "Studio beauty and jewelry close-up portrait",
            },
            caption: "Solaire — Fine Jewelry",
            category: "Beauty",
          },
        ],
      },
      settings: {
        variant: "editorial",
        columns: 2,
        showCaptions: true,
        aspectRatio: "portrait",
      },
    },
    {
      id: "le-about",
      type: "about",
      label: "About",
      visible: true,
      content: {
        eyebrow: "THE ATELIER",
        title: "Sculpting Silhouettes Through Print Sensibility",
        description:
          "Atelier Moreau bridges classic European print photography with contemporary commercial direction. Every campaign is built around tactile lighting, architectural framing, and unmistakable brand identity.",
        secondaryDescription:
          "Featured in Vogue Italia, Harper's Bazaar, Wallpaper*, and Kinfolk.",
        signature: "Julien Moreau",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=85",
          alt: "Editorial fashion portrait against textured backdrop",
          objectPosition: "50% 25%",
        },
      },
      settings: {
        variant: "editorial",
        showSignature: true,
      },
    },
    {
      id: "le-testimonials",
      type: "testimonials",
      label: "Press & Clients",
      visible: true,
      content: {
        eyebrow: "CLIENT NOTES",
        title: "Creative Directors on Working Together",
        items: [
          {
            id: "le-t1",
            quote:
              "Julien brings an extraordinary editorial eye to set. Our Autumn campaign became our highest-performing visual launch in five years.",
            author: "Camille Laurent",
            role: "Creative Director, Maison Valois",
            avatar: null,
          },
          {
            id: "le-t2",
            quote:
              "Precision, calm authority, and luminous color grading. Atelier Moreau elevates every garment into a collector's frame.",
            author: "Lorenzo Conti",
            role: "Fashion Editor, Milan",
            avatar: null,
          },
        ],
      },
      settings: {
        variant: "minimal",
        showAvatars: false,
      },
    },
    {
      id: "le-contact",
      type: "contact",
      label: "Contact",
      visible: true,
      content: {
        eyebrow: "REPRESENTATION",
        title: "Commissions & Bookings",
        description:
          "Represented globally for fashion, beauty, and luxury commercial campaigns. Direct studio inquiries welcome.",
        email: "paris@ateliermoreau.com",
        phone: "+33 1 42 68 51 90",
        location: "Le Marais, Paris",
        availabilityNote: "Booking Autumn/Winter & Resort productions.",
        socialLinks: [
          { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
          { platform: "behance", url: "https://behance.net", label: "Portfolio" },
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
