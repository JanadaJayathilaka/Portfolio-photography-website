import type { TemplateDefinition } from "@/types";

export const warmLifestyleTemplate: TemplateDefinition = {
  id: "warm-lifestyle",
  name: "Warm Lifestyle",
  tagline: "Sunlit terracotta, soft organic curves, and heartfelt everyday storytelling.",
  description:
    "An inviting, earthy palette with gentle rounded imagery built for family, maternity, newborn, and lifestyle photographers who celebrate genuine connection.",
  category: "lifestyle",
  audience: "Family & Lifestyle Photographers",
  previewImage:
    "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=85",
  photographerName: "Hannah Wilder",
  badgeColor: "#B66A4B",
  theme: {
    primaryColor: "#B66A4B",
    backgroundColor: "#FBF7F2",
    surfaceColor: "#F4EAE0",
    textColor: "#332924",
    mutedTextColor: "#7E6D63",
    accentColor: "#7A8B75",
    headingFont: "Lora",
    bodyFont: "Nunito Sans",
    borderRadius: "rounded",
  },
  sections: [
    {
      id: "wl-hero",
      type: "hero",
      label: "Hero",
      visible: true,
      content: {
        eyebrow: "FAMILY & LIFESTYLE PHOTOGRAPHY",
        title: "Golden Hour Memories You'll Feel Forever",
        subtitle:
          "Relaxed, sun-drenched sessions for families, newborns, and growing seasons in Austin and the Texas Hill Country.",
        buttonText: "See Family Stories",
        buttonHref: "#gallery",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1600&q=85",
          alt: "Warm sunlit family moment outdoors in golden meadow",
          objectPosition: "50% 35%",
        },
      },
      settings: {
        variant: "split",
        overlayOpacity: 0.2,
        alignment: "left",
        fullHeight: false,
      },
    },
    {
      id: "wl-about",
      type: "about",
      label: "About",
      visible: true,
      content: {
        eyebrow: "HI, I'M HANNAH",
        title: "No Stiff Poses — Just Barefoot Laughter & Real Connection",
        description:
          "Childhood moves faster than we ever expect. My sessions feel more like an unhurried afternoon walk or a cozy morning at home — leaving room for curiosity, cuddles, and genuine belly laughs.",
        secondaryDescription:
          "I help with wardrobe styling, location scouting, and heirloom print design so your favorite frames end up on your walls instead of sitting forgotten on a hard drive.",
        signature: "Warmly, Hannah",
        image: {
          source: "url",
          value:
            "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?auto=format&fit=crop&w=1000&q=85",
          alt: "Mother holding child in soft sunlit home",
          objectPosition: "50% 30%",
        },
      },
      settings: {
        variant: "split-left",
        showSignature: true,
      },
    },
    {
      id: "wl-gallery",
      type: "gallery",
      label: "Gallery",
      visible: true,
      content: {
        eyebrow: "RECENT SESSIONS",
        title: "Everyday Magic",
        subtitle:
          "Maternity afternoons, cozy in-home newborn mornings, and sunlit family adventures.",
        items: [
          {
            id: "wl-g1",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=1000&q=85",
              alt: "Family walking together along golden trail",
            },
            caption: "The Alvarez Family — Sunset Meadow",
            category: "Family",
          },
          {
            id: "wl-g2",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=85",
              alt: "Tender newborn hands wrapped in soft knit blanket",
            },
            caption: "Baby Theo — In-Home Newborn",
            category: "Newborn",
          },
          {
            id: "wl-g3",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85",
              alt: "Joyful child laughing in warm afternoon light",
            },
            caption: "Maya — Golden Hour",
            category: "Childhood",
          },
          {
            id: "wl-g4",
            image: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=85",
              alt: "Playful family portrait on cozy blanket",
            },
            caption: "The Brooks Family — Autumn",
            category: "Lifestyle",
          },
        ],
      },
      settings: {
        variant: "grid",
        columns: 2,
        showCaptions: true,
        aspectRatio: "landscape",
      },
    },
    {
      id: "wl-testimonials",
      type: "testimonials",
      label: "Testimonials",
      visible: true,
      content: {
        eyebrow: "LOVE NOTES",
        title: "What Families Are Saying",
        items: [
          {
            id: "wl-t1",
            quote:
              "Hannah has a gift with kids! Our toddler was shy for two minutes and giggling the rest of the evening. These photos are our most treasured keepsake.",
            author: "Rachel & Devon",
            role: "Family Session, Austin",
            avatar: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
              alt: "Rachel portrait",
            },
          },
          {
            id: "wl-t2",
            quote:
              "From helping pick our outfits to delivering the warmest gallery I've ever seen, Hannah made the whole experience completely stress-free.",
            author: "Lauren M.",
            role: "In-Home Newborn Session",
            avatar: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
              alt: "Lauren portrait",
            },
          },
          {
            id: "wl-t3",
            quote:
              "We book Hannah every autumn. Watching our family grow through her gentle lens is a tradition we'll never give up.",
            author: "The Patel Family",
            role: "Annual Family Portrait",
            avatar: {
              source: "url",
              value:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
              alt: "Patel family",
            },
          },
        ],
      },
      settings: {
        variant: "cards",
        showAvatars: true,
      },
    },
    {
      id: "wl-contact",
      type: "contact",
      label: "Contact",
      visible: true,
      content: {
        eyebrow: "SAY HELLO",
        title: "Let's Plan Your Session",
        description:
          "Tell me a little about your family and the season you want to remember. I'll send over my session guide and open golden-hour dates.",
        email: "hannah@wilderlight.co",
        phone: "+1 (512) 555-0148",
        location: "Austin, Texas",
        availabilityNote: "Booking Spring & Fall golden-hour sessions.",
        socialLinks: [
          { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
          { platform: "pinterest", url: "https://pinterest.com", label: "Pinterest" },
          { platform: "facebook", url: "https://facebook.com", label: "Facebook" },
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
