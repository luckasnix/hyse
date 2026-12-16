import type { Resolvers } from "./generated/resolvers.ts";
import { scalars } from "./scalars.ts";

const requireParent = async <T>(record: Promise<T | null>) => {
  const parent = await record;
  if (!parent) {
    throw new Error("Missing parent record");
  }
  return parent;
};

export const resolvers = {
  ...scalars,
  Query: {
    comics: (_, __, { repository }) => repository.comics(),
    comic: (_, { id }, { repository }) => repository.comic(id),
    chapter: (_, { id }, { repository }) => repository.chapter(id),
    page: (_, { id }, { repository }) => repository.page(id),
    user: (_, { id }, { repository }) => repository.user(id),
    recommendations: (_, __, { repository }) => repository.recommendations(),
    recommendation: (_, { id }, { repository }) =>
      repository.recommendation(id),
    advertisements: (_, __, { repository }) => repository.advertisements(),
    advertisement: (_, { id }, { repository }) => repository.advertisement(id),
  },
  Comic: {
    chapters: ({ id }, _, { repository }) => repository.chapters(id),
    credits: ({ id }, _, { repository }) => repository.comicCredits(id),
  },
  Chapter: {
    comic: ({ comicId }, _, { repository }) =>
      requireParent(repository.comic(comicId)),
    pages: ({ id }, _, { repository }) => repository.pages(id),
    credits: ({ id }, _, { repository }) => repository.chapterCredits(id),
  },
  Page: {
    chapter: ({ chapterId }, _, { repository }) =>
      requireParent(repository.chapter(chapterId)),
  },
  User: {
    works: ({ profile }, _, { repository }) => repository.works(profile.id),
  },
  Recommendation: {
    comics: (recommendation, _, { repository }) =>
      repository.recommendedComics(recommendation),
  },
} satisfies Resolvers;
