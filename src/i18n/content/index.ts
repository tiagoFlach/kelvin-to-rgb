import type { Locale } from "../config";
import de from "./de";
import en, { type Content } from "./en";
import es from "./es";
import fr from "./fr";
import pt from "./pt";

export type { Content };

/**
 * Page title, description and longer texts. Kept apart from the messages
 * because only the build uses them, so they stay out of the browser bundle.
 */
export const contents: Record<Locale, Content> = { en, pt, es, fr, de };

export function getContent(locale: Locale): Content {
  return contents[locale];
}
