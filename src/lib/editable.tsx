import { type ImgHTMLAttributes, type ReactNode } from "react";
import { useT } from "@/lib/i18n";
import { imageKey, type ContentMap } from "@/lib/content";
import { ContentContext, useContentMap } from "@/lib/content-context";

export function ContentProvider({ value, children }: { value: ContentMap; children: ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

/** Read an image override by its stable field name. */
export function useContent() {
  const content = useContentMap();
  return {
    content,
    get: (field: string, fallback: string) => content[imageKey(field)]?.en ?? fallback,
    link: (field: string, fallback: string) => content[`link:${field}`]?.en ?? fallback,
  };
}

type EditCtx = { edit: false; get: (field: string, fallback: string) => string; pick: (field: string) => void };

/** Kept for the existing hero markup; editing now lives in the secure admin dashboard. */
export function useEditable(): EditCtx {
  const { get } = useContent();
  return { edit: false, get, pick() {} };
}

/** All site copy is editable from Admin → Text content, in both languages. */
export function T({ d }: { k?: string | undefined; d: string; line?: boolean }) {
  const tr = useT();
  return <>{tr(d)}</>;
}

type EditableImgProps = ImgHTMLAttributes<HTMLImageElement> & { k?: string; d?: string };

/** An image whose stable field can be replaced from Admin → Images. */
export function Img({ k, d, src, ...rest }: EditableImgProps) {
  const { get } = useContent();
  const fallback = d ?? src ?? "";
  const field = k ?? fallback;
  return <img {...rest} src={get(field, fallback)} />;
}
