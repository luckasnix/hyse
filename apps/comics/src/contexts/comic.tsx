import { createContext, type ReactNode, useContext, useMemo } from "react";

import type { ReadChapterQuery } from "#/graphql/generated/graphql.ts";

type ReaderChapter = NonNullable<ReadChapterQuery["chapter"]>;

export type ComicContextValue = {
  comic: Omit<ReaderChapter["comic"], "chapters">;
  chapters: ReaderChapter["comic"]["chapters"];
  pages: ReaderChapter["pages"];
  currentComicId: string | null;
  currentChapterId: string | null;
};

export type ComicProviderProps = Readonly<
  ComicContextValue & {
    children: ReactNode;
  }
>;

export const ComicContext = createContext<ComicContextValue | null>(null);

export const ComicProvider = ({
  children,
  comic,
  chapters,
  pages,
  currentComicId,
  currentChapterId,
}: ComicProviderProps) => {
  const value = useMemo(
    () => ({
      comic,
      chapters,
      pages,
      currentComicId,
      currentChapterId,
    }),
    [comic, chapters, pages, currentComicId, currentChapterId],
  );

  return <ComicContext value={value}>{children}</ComicContext>;
};

export const useComic = () => {
  const context = useContext(ComicContext);

  if (!context) {
    throw new Error("The hook 'useComic' must be used inside 'ComicProvider'.");
  }

  return context;
};
