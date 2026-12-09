export type ContentKind = "text" | "image" | "link";

export type ContentEntry = {
  en: string;
  bn: string;
  kind: ContentKind;
};

export type ContentMap = Record<string, ContentEntry>;

export const textKey = (englishDefault: string) => `text:${englishDefault}`;
export const imageKey = (field: string) => `image:${field}`;
export const linkKey = (field: string) => `link:${field}`;

export function localizedContent(
  content: ContentMap,
  englishDefault: string,
  lang: "en" | "bn",
): string | undefined {
  const entry = content[textKey(englishDefault)];
  if (!entry) return undefined;
  return lang === "bn" ? entry.bn : entry.en;
}

export function mediaContent(content: ContentMap, field: string, fallback: string): string {
  return content[imageKey(field)]?.en ?? fallback;
}
