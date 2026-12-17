import type { ComicContextValue } from "#/contexts/comic.tsx";
import type { ReadChapterQuery } from "#/graphql/generated/graphql.ts";

import { openingChapterMock, orderedChaptersMock } from "./chapters.ts";
import { easternComicMock } from "./comics.ts";
import { chapterPagesMock } from "./pages.ts";

export const readerChapterMock: NonNullable<ReadChapterQuery["chapter"]> = {
  id: openingChapterMock.id,
  comic: { ...easternComicMock, chapters: orderedChaptersMock },
  pages: chapterPagesMock,
};

export const defaultReaderMock: ComicContextValue = {
  comic: readerChapterMock.comic,
  chapters: readerChapterMock.comic.chapters,
  pages: readerChapterMock.pages,
  currentComicId: readerChapterMock.comic.id,
  currentChapterId: readerChapterMock.id,
};
