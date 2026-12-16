export const comicStructureValues = [
  "single-panel",
  "traditional",
  "long-scroll",
] as const;
export type ComicStructure = (typeof comicStructureValues)[number];

export const comicGenreValues = [
  "action",
  "adventure",
  "biography",
  "comedy",
  "crime",
  "drama",
  "educational",
  "fantasy",
  "historical",
  "horror",
  "mystery",
  "post-apocalyptic",
  "psychological",
  "romance",
  "satire",
  "sci-fi",
  "slice-of-life",
  "sport",
  "superhero",
  "supernatural",
  "thriller",
  "war",
  "western",
] as const;
export type ComicGenre = (typeof comicGenreValues)[number];

export const contentWarningValues = [
  "ai-generated",
  "graphic-violence",
  "sexual-content",
  "strong-language",
  "substance-use",
] as const;
export type ContentWarning = (typeof contentWarningValues)[number];

export const pageBackgroundTextureValues = [
  "newsprint",
  "parchment",
  "recycled-paper",
  "uncoated-paper",
  "uncoated-paper-inked",
] as const;
export type PageBackgroundTexture =
  (typeof pageBackgroundTextureValues)[number];

export const comicRoleValues = [
  "comics:owner",
  "comics:writer",
  "comics:penciller",
  "comics:inker",
  "comics:colorist",
  "comics:letterer",
  "comics:cover-artist",
  "comics:translator",
  "comics:editor",
  "comics:publisher",
] as const;
export type ComicRole = (typeof comicRoleValues)[number];

export const supportedLanguageValues = ["en-US", "pt-BR"] as const;
export type SupportedLanguage = (typeof supportedLanguageValues)[number];

export const advertisementCtaPositionValues = [
  "top-left",
  "top-center",
  "top-right",
  "center-left",
  "center",
  "center-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
] as const;
export type AdvertisementCtaPosition =
  (typeof advertisementCtaPositionValues)[number];
