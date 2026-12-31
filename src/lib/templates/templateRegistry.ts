import type { TemplateCategory, TemplateDefinition } from "@/types";
import { cinematicPortfolioTemplate } from "./definitions/cinematic-portfolio";
import { elegantWeddingTemplate } from "./definitions/elegant-wedding";
import { luxuryEditorialTemplate } from "./definitions/luxury-editorial";
import { minimalStudioTemplate } from "./definitions/minimal-studio";
import { warmLifestyleTemplate } from "./definitions/warm-lifestyle";

/**
 * Open/Closed template registry interface.
 * New templates can be added to the registry without changing gallery or editor consumers.
 */
export interface ITemplateRegistry {
  getAll(): readonly TemplateDefinition[];
  getById(id: string): TemplateDefinition | undefined;
  getByCategory(category: TemplateCategory): readonly TemplateDefinition[];
}

class TemplateRegistryImpl implements ITemplateRegistry {
  private readonly templates: ReadonlyMap<string, TemplateDefinition>;
  private readonly orderedList: readonly TemplateDefinition[];

  constructor(definitions: readonly TemplateDefinition[]) {
    this.orderedList = Object.freeze([...definitions]);
    this.templates = new Map(definitions.map((def) => [def.id, def]));
  }

  getAll(): readonly TemplateDefinition[] {
    return this.orderedList;
  }

  getById(id: string): TemplateDefinition | undefined {
    return this.templates.get(id);
  }

  getByCategory(category: TemplateCategory): readonly TemplateDefinition[] {
    return this.orderedList.filter((tpl) => tpl.category === category);
  }
}

export const templateRegistry: ITemplateRegistry = new TemplateRegistryImpl([
  elegantWeddingTemplate,
  cinematicPortfolioTemplate,
  minimalStudioTemplate,
  luxuryEditorialTemplate,
  warmLifestyleTemplate,
]);
