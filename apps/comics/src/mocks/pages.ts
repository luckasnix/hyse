import type { ReadChapterQuery } from "#/graphql/generated/graphql.ts";

type Page = NonNullable<ReadChapterQuery["chapter"]>["pages"][number];

export const plainPageMock: Page = {
  id: "z1Fn7wR3cV8p",
  imageUrl: "https://cdn.example.com/night-rail/01/001.webp",
  imageWidth: 1080,
  imageHeight: 1620,
  backgroundTexture: null,
};

export const texturedPageMock: Page = {
  id: "b7Kr5hM2qN9s",
  imageUrl: "https://cdn.example.com/night-rail/01/002.webp",
  imageWidth: 1080,
  imageHeight: 1620,
  backgroundTexture: "uncoated-paper-inked",
};

export const landscapePageMock: Page = {
  id: "v4Ht9kQ7sW2m",
  imageUrl: "https://cdn.example.com/night-rail/01/003.webp",
  imageWidth: 2160,
  imageHeight: 1620,
  backgroundTexture: null,
};

export const chapterPagesMock = [
  plainPageMock,
  texturedPageMock,
  landscapePageMock,
];
