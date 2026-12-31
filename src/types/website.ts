import type { WebsiteSection } from "./section";

export const WEBSITE_SCHEMA_VERSION = 1 as const;

export type FontFamilyKey =
  | "Playfair Display"
  | "Cormorant Garamond"
  | "Bodoni Moda"
  | "Lora"
  | "Lato"
  | "Inter"
  | "DM Sans"
  | "Montserrat"
  | "Nunito Sans"
  | "Plus Jakarta Sans";

export interface WebsiteTheme {
  readonly primaryColor: string;
  readonly backgroundColor: string;
  readonly surfaceColor: string;
  readonly textColor: string;
  readonly mutedTextColor: string;
  readonly accentColor: string;
  readonly headingFont: FontFamilyKey;
  readonly bodyFont: FontFamilyKey;
  readonly borderRadius: "none" | "subtle" | "rounded";
}

export interface Website {
  readonly schemaVersion: number;
  readonly id: string;
  readonly templateId: string;
  readonly name: string;
  readonly photographerName: string;
  readonly theme: WebsiteTheme;
  readonly sections: readonly WebsiteSection[];
  readonly createdAt: number;
  readonly updatedAt: number;
}

export type DeviceViewport = "desktop" | "tablet" | "mobile";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

export interface ProjectSummary {
  readonly id: string;
  readonly templateId: string;
  readonly name: string;
  readonly photographerName: string;
  readonly updatedAt: number;
  readonly createdAt: number;
  readonly previewImage: string | null;
}
