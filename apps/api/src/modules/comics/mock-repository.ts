import type { ComicRole } from "@hyse/contracts/comics";
import type { Catalog, ComicsRepository } from "./repository.ts";

const indexById = <T extends { id: string }>(records: T[]) =>
  new Map(records.map((record) => [record.id, record]));

export const createMockRepository = (catalog: Catalog): ComicsRepository => {
  const comics = indexById(catalog.comics);
  const chapters = indexById(catalog.chapters);
  const pages = indexById(catalog.pages);
  const users = new Map(catalog.users.map((user) => [user.profile.id, user]));
  const advertisements = indexById(catalog.advertisements);
  const recommendations = indexById(catalog.recommendations);
  const chaptersByComic = Map.groupBy(
    catalog.chapters,
    (chapter) => chapter.comicId,
  );
  const pagesByChapter = Map.groupBy(catalog.pages, (page) => page.chapterId);
  const creditsByChapter = Map.groupBy(
    catalog.credits,
    (credit) => credit.chapterId,
  );

  // Both work lists and comic credits use the first occurrence of each role.
  const rolesByComic = new Map<string, Map<string, Set<ComicRole>>>();
  for (const { chapterId, userId, roles } of catalog.credits) {
    const chapter = chapters.get(chapterId);
    if (!chapter || !users.has(userId)) {
      continue;
    }
    const byUser =
      rolesByComic.get(chapter.comicId) ?? new Map<string, Set<ComicRole>>();
    const distinct = byUser.get(userId) ?? new Set<ComicRole>();
    for (const role of roles) {
      distinct.add(role);
    }
    byUser.set(userId, distinct);
    rolesByComic.set(chapter.comicId, byUser);
  }

  const creditFor = (userId: string, roles: Iterable<ComicRole>) => {
    const user = users.get(userId);
    return user ? [{ user: user.profile, roles: [...roles] }] : [];
  };

  return {
    comics: async () => catalog.comics,
    comic: async (id) => comics.get(id) ?? null,
    chapters: async (comicId) => chaptersByComic.get(comicId) ?? [],
    chapter: async (id) => chapters.get(id) ?? null,
    pages: async (chapterId) => pagesByChapter.get(chapterId) ?? [],
    page: async (id) => pages.get(id) ?? null,
    chapterCredits: async (chapterId) =>
      (creditsByChapter.get(chapterId) ?? []).flatMap(({ userId, roles }) =>
        creditFor(userId, roles),
      ),
    comicCredits: async (comicId) =>
      [...(rolesByComic.get(comicId) ?? [])].flatMap(([userId, roles]) =>
        creditFor(userId, roles),
      ),
    user: async (id) => users.get(id) ?? null,
    works: async (userId) =>
      catalog.comics.flatMap((comic) => {
        const roles = rolesByComic.get(comic.id)?.get(userId);
        return roles ? [{ comic, roles: [...roles] }] : [];
      }),
    recommendations: async () => catalog.recommendations,
    recommendation: async (id) => recommendations.get(id) ?? null,
    recommendedComics: async ({ comicIds }) =>
      comicIds.flatMap((id) => {
        const comic = comics.get(id);
        return comic ? [comic] : [];
      }),
    advertisements: async () => catalog.advertisements,
    advertisement: async (id) => advertisements.get(id) ?? null,
  };
};
