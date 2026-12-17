import type { ChapterItemFragment } from "#/graphql/generated/graphql.ts";

export const openingChapterMock: ChapterItemFragment = {
  id: "m6Vh4RZp9T",
  title: "The Silent Station",
  synopsis: "A courier arrives at the last station on a disused railway.",
};

export const secondChapterMock: ChapterItemFragment = {
  id: "T8nB2jD5sQ",
  title: "A Signal in the Fog",
  synopsis: "A light flickers on the far side of the valley.",
};

export const orderedChaptersMock = [openingChapterMock, secondChapterMock];
