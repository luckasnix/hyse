import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { execute } from "#/graphql/client.server.ts";
import {
  ChapterCreditsDocument,
  ComicDetailsDocument,
  HomeDocument,
  ProfileDocument,
  ReadChapterDocument,
} from "#/graphql/generated/graphql.ts";

const byId = z.strictObject({
  id: z
    .string()
    .min(1)
    .max(128)
    .regex(/^[A-Za-z0-9_-]+$/),
});

export const readChapter = createServerFn()
  .validator(byId)
  .handler(async ({ data }) => {
    const { chapter } = await execute(ReadChapterDocument, data);
    if (!chapter) {
      throw notFound();
    }
    return chapter;
  });

export const getChapterCredits = createServerFn()
  .validator(byId)
  .handler(async ({ data }) => {
    const { chapter } = await execute(ChapterCreditsDocument, data);
    return chapter?.credits ?? [];
  });

export const getComicDetails = createServerFn()
  .validator(byId)
  .handler(async ({ data }) => {
    const { comic } = await execute(ComicDetailsDocument, data, [
      "comic",
      "credits",
    ]);
    if (!comic) {
      throw notFound();
    }
    return { ...comic, credits: comic.credits ?? [] };
  });

export const getProfile = createServerFn()
  .validator(byId)
  .handler(async ({ data }) => {
    const { user } = await execute(ProfileDocument, data);
    if (!user) {
      throw notFound();
    }
    return user;
  });

export const getHome = createServerFn().handler(async () => {
  const { recommendations, advertisements } = await execute(HomeDocument, {}, [
    "advertisements",
  ]);
  return { recommendations, advertisements: advertisements ?? [] };
});
