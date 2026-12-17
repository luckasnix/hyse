import { env } from "cloudflare:workers";
import { isNotFound } from "@tanstack/react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ZodType } from "zod";
import {
  ChapterCreditsDocument,
  ComicDetailsDocument,
  HomeDocument,
  ProfileDocument,
  ReadChapterDocument,
} from "#/graphql/generated/graphql.ts";
import { openingChapterMock, secondChapterMock } from "#/mocks/chapters.ts";
import {
  comicWithUnavailableCreditsMock,
  easternComicMock,
} from "#/mocks/comics.ts";
import { readerChapterMock } from "#/mocks/reader.ts";
import { homeRecommendationsMock } from "#/mocks/recommendations.ts";
import { defaultUserMock, profileWithWorksMock } from "#/mocks/users.ts";

import {
  getChapterCredits,
  getComicDetails,
  getHome,
  getProfile,
  readChapter,
} from "./comics.ts";

const fetchApi = vi.mocked(env.HYSE_API.fetch);

// Vitest runs without the Start compiler. Run the actual validators and handlers in process.
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    handler: (handler: () => unknown) => handler,
    validator: (schema: ZodType) => ({
      handler:
        (handler: (input: { data: unknown }) => unknown) =>
        async ({ data }: { data: unknown }) =>
          handler({ data: schema.parse(data) }),
    }),
  }),
}));

beforeEach(() => {
  fetchApi.mockReset();
});

const expectOperation = (
  document: { toString(): string },
  variables: object,
) => {
  expect(fetchApi).toHaveBeenCalledExactlyOnceWith(
    "https://hyse-api/comics/graphql",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: document.toString(), variables }),
    },
  );
};

describe("Comics server functions", () => {
  it("loads the chapter, sibling chapters and ordered pages without credits", async () => {
    const { id } = readerChapterMock;
    fetchApi.mockResolvedValue(
      Response.json({ data: { chapter: readerChapterMock } }),
    );

    await expect(readChapter({ data: { id } })).resolves.toEqual(
      readerChapterMock,
    );
    expectOperation(ReadChapterDocument, { id });
    expect(ReadChapterDocument.toString()).not.toContain("credits");
  });

  it("loads only chapter credits on demand and preserves empty lists", async () => {
    const id = secondChapterMock.id;
    fetchApi.mockResolvedValue(
      Response.json({ data: { chapter: { credits: [] } } }),
    );
    await expect(getChapterCredits({ data: { id } })).resolves.toEqual([]);
    expectOperation(ChapterCreditsDocument, { id });
  });

  it("handles a chapter that disappeared before opening the drawer", async () => {
    fetchApi.mockResolvedValue(Response.json({ data: { chapter: null } }));
    await expect(
      getChapterCredits({ data: { id: "missing" } }),
    ).resolves.toEqual([]);
  });

  it("keeps a comic and its chapters when aggregated credits fail", async () => {
    const { id } = easternComicMock;
    const comic = comicWithUnavailableCreditsMock;
    fetchApi.mockResolvedValue(
      Response.json({
        data: { comic },
        errors: [{ message: "Private", path: ["comic", "credits", 0, "user"] }],
      }),
    );
    await expect(getComicDetails({ data: { id } })).resolves.toEqual({
      ...comic,
      credits: [],
    });
    expectOperation(ComicDetailsDocument, { id });
  });

  it("loads a public profile with its works and roles", async () => {
    const { id } = defaultUserMock.profile;
    fetchApi.mockResolvedValue(
      Response.json({ data: { user: profileWithWorksMock } }),
    );
    await expect(getProfile({ data: { id } })).resolves.toEqual(
      profileWithWorksMock,
    );
    expectOperation(ProfileDocument, { id });
    expect(ProfileDocument.toString()).not.toMatch(
      /preferences|preferredLanguage/,
    );
  });

  it("preserves editorial order when advertisements fail", async () => {
    fetchApi.mockResolvedValue(
      Response.json({
        data: {
          recommendations: homeRecommendationsMock,
          advertisements: null,
        },
        errors: [{ message: "Private", path: ["advertisements"] }],
      }),
    );
    await expect(getHome()).resolves.toEqual({
      recommendations: homeRecommendationsMock,
      advertisements: [],
    });
    expectOperation(HomeDocument, {});
  });

  it.each([
    ["chapter", readChapter],
    ["comic", getComicDetails],
    ["user", getProfile],
  ] as const)("reports missing %s as not found", async (field, load) => {
    fetchApi.mockResolvedValue(Response.json({ data: { [field]: null } }));
    await expect(load({ data: { id: "missing" } })).rejects.toSatisfy(
      isNotFound,
    );
  });

  it.each(["", " ", "a".repeat(129), "../user", "{ users }"])(
    "rejects invalid ID %j before accessing the binding",
    async (id) => {
      await expect(readChapter({ data: { id } })).rejects.toThrow();
      expect(fetchApi).not.toHaveBeenCalled();
    },
  );

  it("rejects an arbitrary document supplied alongside a valid ID", async () => {
    const data = { id: openingChapterMock.id, query: "{ comics { id } }" };
    await expect(readChapter({ data })).rejects.toThrow();
    expect(fetchApi).not.toHaveBeenCalled();
  });

  it.each([
    new Response("Private", { status: 503 }),
    new Response("Private"),
    Response.json({ errors: [{ message: "Private" }] }),
    Response.json({ data: null }),
    Response.json({
      data: { recommendations: [] },
      errors: [{ message: "Private" }],
    }),
    Response.json({
      data: { recommendations: [], advertisements: null },
      errors: [{ path: ["advertisements"] }, { path: ["recommendations", 0] }],
    }),
  ])(
    "hides HTTP and GraphQL failures without accepting critical errors",
    async (response) => {
      fetchApi.mockResolvedValue(response);
      await expect(getHome()).rejects.toThrow(/^Failed to load Comics data\.$/);
    },
  );

  it("distinguishes a failed chapter field from a missing chapter", async () => {
    fetchApi.mockResolvedValue(
      Response.json({
        data: { chapter: null },
        errors: [{ message: "Private", path: ["chapter", "pages"] }],
      }),
    );
    await expect(readChapter({ data: { id: "unknown" } })).rejects.toThrow(
      "Failed to load Comics data.",
    );
  });

  it("does not leak transport errors", async () => {
    fetchApi.mockRejectedValue(new Error("Private"));
    await expect(getHome()).rejects.toThrow(/^Failed to load Comics data\.$/);
  });
});
