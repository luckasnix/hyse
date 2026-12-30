import type { ComicContextValue } from "#/contexts/comic.tsx";
import type {
  ComicDetailsQuery,
  ComicThumbnailFragment,
} from "#/graphql/generated/graphql.ts";
import type { ContentWarning } from "#/types/comics.ts";

import { orderedChaptersMock } from "./chapters.ts";

export const easternComicMock: ComicContextValue["comic"] = {
  id: "u7Ws3BqL",
  title: "Night Rail",
  synopsis:
    "A courier follows a mountain railway that only appears after midnight.",
  direction: "eastern",
  orientation: "portrait",
};

export const westernComicMock: ComicContextValue["comic"] = {
  id: "Rx2P8kNc",
  title: "Saltwind Bay",
  synopsis: "Two lighthouse keepers chart an island that drifts with the tide.",
  direction: "western",
  orientation: "landscape",
};

export const easternComicThumbnailMock: ComicThumbnailFragment = {
  id: easternComicMock.id,
  title: easternComicMock.title,
  thumbnailUrl: "https://cdn.example.com/night-rail/thumbnail.webp",
};

export const westernComicThumbnailMock: ComicThumbnailFragment = {
  id: westernComicMock.id,
  title: westernComicMock.title,
  thumbnailUrl: "https://cdn.example.com/saltwind-bay/thumbnail.webp",
};

export const comicWithContentWarningsMock = {
  title: "Ashes of Calder",
  contentWarnings: [
    "graphic-violence",
    "strong-language",
    "substance-use",
  ] satisfies ContentWarning[],
};

export const comicWithUnavailableCreditsMock: NonNullable<
  ComicDetailsQuery["comic"]
> = {
  title: easternComicMock.title,
  synopsis: easternComicMock.synopsis,
  coverUrl: "https://cdn.example.com/night-rail/cover.webp",
  genres: ["adventure", "supernatural"],
  socialLinks: {
    x: null,
    instagram: null,
  },
  chapters: orderedChaptersMock,
  credits: null,
};
