import type { WebsiteSection } from "./section";
import type { WebsiteTheme } from "./website";

export type TemplateCategory =
  | "wedding"
  | "travel"
  | "portrait"
  | "fashion"
  | "lifestyle";

export interface TemplateDefinition {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly category: TemplateCategory;
  readonly audience: string;
  readonly previewImage: string;
  readonly photographerName: string;
  readonly badgeColor: string;
  readonly theme: WebsiteTheme;
  readonly sections: readonly WebsiteSection[];
}
