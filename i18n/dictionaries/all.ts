import type { Locale } from "../config";
import en, { type Dictionary } from "./en";
import pt from "./pt";

/**
 * Every dictionary, loaded up front. For code outside the `[lang]` pages (route handlers,
 * the MCP server) that is handed a locale instead of reading it from the URL.
 */
export const dictionaries: Record<Locale, Dictionary> = { en, pt };
