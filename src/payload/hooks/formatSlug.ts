import type { FieldHook } from "payload";
import { slugify } from "@/utils/slugify";

export const formatSlug = (fallbackField: string): FieldHook =>
  ({ value, data }) => {
    if (typeof value === "string" && value.length > 0) return slugify(value);
    const fallback = data?.[fallbackField];
    if (typeof fallback === "string") return slugify(fallback);
    return value;
  };
