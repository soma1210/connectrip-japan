import type { UpdateArticle } from "./types";
import hubUpdates from "./hub-updates.json";

/**
 * Kansai Travel Updates.
 * Populated exclusively from verified Content Hub public exports via
 * `scripts/reflect-public-export.mjs` (never hand-copied or auto-approved).
 */
export const UPDATE_ARTICLES: UpdateArticle[] = hubUpdates as UpdateArticle[];
