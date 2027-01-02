import type { Metadata } from "next";
import { GOOGLE_FONT_VARIABLES } from "@/lib/theme/googleFonts";
import { BRAND_ICON_URL } from "@/components/ui/BrandLogo";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumina — Photography Website Builder",
  description:
    "Create a refined photography portfolio in minutes. Choose from five editorial templates, customize every section visually, and preview across devices — no account required.",
  icons: {
    icon: BRAND_ICON_URL,
    shortcut: BRAND_ICON_URL,
    apple: BRAND_ICON_URL,
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" className={`${GOOGLE_FONT_VARIABLES} h-full antialiased`}>
      <body className="min-h-full bg-stone-50 text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
