import rawContent from "./content.json";
import type { ContentDocument, Sections, PageKey } from "./type";

// JSON imports widen string literals; narrow them to the documented content schema.
export const content = rawContent as ContentDocument;
export const template = content.Finora.templateComponents["template-1"];
export const sections = content.Finora.sections;
export function getSection<K extends keyof Sections>(
  key: K,
  variant: string,
): Sections[K]["variants"][string] {
  const value = sections[key].variants[variant];
  if (!value) throw new Error(`Missing content variant: ${key}.${variant}`);
  return value as Sections[K]["variants"][string];
}
// Fail clearly when a page references an unknown section or variant.
for (const page of Object.values(template.pages)) {
  for (const entry of page.components) getSection(entry.key, entry.component);
}
export const site = getSection("Site", template.shared.Site);
export const services = getSection("Services", "FinoraServices1");
export const blog = getSection("Blog", "FinoraBlog1");
export function pageMetadata(page: PageKey) {
  const { title, description } = template.pages[page];
  return { title, description };
}
