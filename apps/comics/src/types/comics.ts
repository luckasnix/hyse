export type {
  ContentWarning,
  PageBackgroundTexture,
} from "@hyse/contracts/comics";
export type { ComicDirection } from "#/graphql/generated/graphql.ts";

/**
 * Mirrors Embla Carousel's internal axis option type because the library does
 * not export it.
 */
export type AxisOptionType = "x" | "y";

/**
 * Mirrors Embla Carousel's internal axis direction option type because the
 * library does not export it.
 */
export type AxisDirectionOptionType = "ltr" | "rtl";
