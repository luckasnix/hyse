import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { createComicsApi } from "../src/modules/comics/index.ts";
import { createMockRepository } from "../src/modules/comics/mock-repository.ts";
import { catalog } from "../src/modules/comics/mocks/catalog.ts";
import { scalars } from "../src/modules/comics/scalars.ts";

const endpoint = "https://hyse-api/comics/graphql";
const post = (query: string, id?: string) =>
  new Request(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query, variables: { id } }),
  });

const execute = async (query: string, id?: string) => {
  const response = await exports.default.fetch(post(query, id));
  expect(response.status).toBe(200);
  return response.json();
};

describe("Comics GraphQL catalog", () => {
  const socialFields = "socialLinks { x instagram }";
  const comicFields = `id structure orientation direction genres contentWarnings title synopsis thumbnailUrl coverUrl ${socialFields}`;
  const chapterFields = "id comicId title synopsis";
  const pageFields =
    "id chapterId imageUrl imageWidth imageHeight backgroundTexture";
  const profileFields = `id username displayName avatarUrl coverUrl preferredLanguage roles ${socialFields}`;
  const creditFields = `roles user { ${profileFields} }`;
  const recommendationFields = `id title comics { ${comicFields} }`;
  const adFields = "id imageUrl cta { url label position tone }";

  const recommendations = catalog.recommendations.map(
    ({ comicIds, ...shelf }) => ({
      ...shelf,
      comics: comicIds.map((id) =>
        catalog.comics.find((comic) => comic.id === id),
      ),
    }),
  );

  it("lists comics, recommendations and advertisements in catalog order", async () => {
    expect(
      await execute(`{
      comics { ${comicFields} }
      recommendations { ${recommendationFields} }
      advertisements { ${adFields} }
    }`),
    ).toEqual({
      data: {
        comics: catalog.comics,
        recommendations,
        advertisements: catalog.advertisements,
      },
    });
  });

  it.each(recommendations)(
    "loads recommendation $id",
    async (recommendation) => {
      const result = await execute(
        `query ($id: ID!) { recommendation(id: $id) { ${recommendationFields} } }`,
        recommendation.id,
      );
      expect(result).toEqual({ data: { recommendation } });
    },
  );

  it.each(catalog.advertisements)(
    "loads advertisement $id",
    async (advertisement) => {
      const result = await execute(
        `query ($id: ID!) { advertisement(id: $id) { ${adFields} } }`,
        advertisement.id,
      );
      expect(result).toEqual({ data: { advertisement } });
    },
  );

  // Keep the expected work order and roles independent of the repository's grouping logic.
  const contributor = catalog.users.find(
    ({ profile }) => profile.id === "xhMmYL0qjhVK",
  )?.profile;
  const contributions = [
    { comicId: "QhbGUrW2", chapterId: "3URztCal8w", roles: ["comics:writer"] },
    {
      comicId: "iEdqrCrJ",
      chapterId: "mduaZ9Iu3k",
      roles: ["comics:letterer"],
    },
    { comicId: "4ShLAvTY", chapterId: "LlAkuYOs5J", roles: ["comics:editor"] },
  ];

  it.each(catalog.comics)(
    "loads comic $id with its chapters and credits",
    async (comic) => {
      const result = await execute(
        `query ($id: ID!) {
        comic(id: $id) {
          ${comicFields}
          chapters { ${chapterFields} }
          credits { ${creditFields} }
        }
      }`,
        comic.id,
      );
      const chapters = catalog.chapters.filter(
        ({ comicId }) => comicId === comic.id,
      );
      const credits = contributions
        .filter(({ comicId }) => comicId === comic.id)
        .map(({ roles }) => ({ user: contributor, roles }));
      expect(result).toEqual({
        data: { comic: { ...comic, chapters, credits } },
      });
    },
  );

  it.each(catalog.chapters)(
    "loads chapter $id with its pages and credits",
    async (chapter) => {
      const result = await execute(
        `query ($id: ID!) {
        chapter(id: $id) {
          ${chapterFields}
          pages { ${pageFields} }
          credits { ${creditFields} }
        }
      }`,
        chapter.id,
      );
      const pages = catalog.pages.filter(
        ({ chapterId }) => chapterId === chapter.id,
      );
      const credits = contributions
        .filter(({ chapterId }) => chapterId === chapter.id)
        .map(({ roles }) => ({ user: contributor, roles }));
      expect(result).toEqual({
        data: { chapter: { ...chapter, pages, credits } },
      });
    },
  );

  it.each(catalog.pages)("loads page $id", async (page) => {
    const result = await execute(
      `query ($id: ID!) { page(id: $id) { ${pageFields} } }`,
      page.id,
    );
    expect(result).toEqual({ data: { page } });
  });

  it.each(catalog.users)(
    "loads profile, preferences and works for $profile.username",
    async (user) => {
      const result = await execute(
        `query ($id: ID!) {
        user(id: $id) {
          profile { ${profileFields} }
          preferences { theme readingAxis }
          works { roles comic { ${comicFields} } }
        }
      }`,
        user.profile.id,
      );
      const works =
        user.profile.id === contributor?.id
          ? contributions.map(({ comicId, roles }) => ({
              comic: catalog.comics.find(({ id }) => id === comicId),
              roles,
            }))
          : [];
      expect(result).toEqual({ data: { user: { ...user, works } } });
    },
  );
});

it("loads sibling chapters and only the current chapter's pages", async () => {
  const response = await execute(
    `query ReadChapter($id: ID!) {
    chapter(id: $id) {
      comic { title chapters { id } }
      pages { chapterId }
    }
  }`,
    "77Pbvn95Tz",
  );
  expect(response).toEqual({
    data: {
      chapter: {
        comic: {
          title: "Forbidden Treasures",
          chapters: [
            { id: "77Pbvn95Tz" },
            { id: "cIPaxxhdRk" },
            { id: "8n86aCriNv" },
          ],
        },
        pages: Array(3).fill({ chapterId: "77Pbvn95Tz" }),
      },
    },
  });
});

it("navigates from a page to the work's credits, distinct from profile roles", async () => {
  expect(
    await execute(`{ page(id: "hL12iPBkjxL1") {
    chapter { id comic { title credits { roles user { username } } } }
  } }`),
  ).toEqual({
    data: {
      page: {
        chapter: {
          id: "3URztCal8w",
          comic: {
            title: "Metaverse Cavalry",
            credits: [
              { roles: ["comics:writer"], user: { username: "luckasnix" } },
            ],
          },
        },
      },
    },
  });
});

it("distinguishes missing entities from empty relationships", async () => {
  expect(
    await execute(`{
    comic(id: "missing") { id }
    chapter(id: "missing") { id }
    page(id: "missing") { id }
    user(id: "missing") { works { roles } }
    recommendation(id: "missing") { id }
    advertisement(id: "missing") { id }
    existing: comic(id: "LPLc5tsY") { credits { roles } }
  }`),
  ).toEqual({
    data: {
      comic: null,
      chapter: null,
      page: null,
      user: null,
      recommendation: null,
      advertisement: null,
      existing: { credits: [] },
    },
  });
});

it("deduplicates work roles across chapters, preserving credit order and catalog order", async () => {
  const userId = "xhMmYL0qjhVK";
  const repository = createMockRepository({
    ...catalog,
    credits: [
      ...catalog.credits,
      { chapterId: "77Pbvn95Tz", userId, roles: ["comics:editor"] },
      {
        chapterId: "cIPaxxhdRk",
        userId,
        roles: ["comics:editor", "comics:writer"],
      },
    ],
  });
  const works = await repository.works(userId);
  expect(works.map((work) => work.comic.id)).toEqual([
    "QhbGUrW2",
    "LPLc5tsY",
    "iEdqrCrJ",
    "4ShLAvTY",
  ]);
  expect(works[1].roles).toEqual(["comics:editor", "comics:writer"]);
  expect(await repository.comicCredits("LPLc5tsY")).toEqual([
    { user: catalog.users[0].profile, roles: works[1].roles },
  ]);
});

it("retains the home and comic data when optional fields fail", async () => {
  const fail = async () => {
    throw new Error("Private upstream details");
  };
  const api = createComicsApi({
    ...createMockRepository(catalog),
    advertisements: fail,
    comicCredits: fail,
  });
  const response = await api.fetch(
    post(`{
    recommendations { id }
    advertisements { id }
    comic(id: "QhbGUrW2") { title credits { roles } }
  }`),
  );
  const result = await response.json();
  expect(result).toMatchObject({
    data: {
      recommendations: [{ id: "trending-now" }, { id: "continue-reading" }],
      advertisements: null,
      comic: { title: "Metaverse Cavalry", credits: null },
    },
    errors: expect.arrayContaining([
      expect.objectContaining({ path: ["advertisements"] }),
      expect.objectContaining({ path: ["comic", "credits"] }),
    ]),
  });
  expect(JSON.stringify(result)).not.toContain("Private upstream details");
});

it("keeps an invalid parent reference from breaking unrelated queries", async () => {
  const api = createComicsApi(
    createMockRepository({ ...catalog, chapters: [] }),
  );
  const response = await api.fetch(
    post(`{
    page(id: "hL12iPBkjxL1") { chapter { id } }
    comic(id: "QhbGUrW2") { chapters { id } credits { roles } }
  }`),
  );
  expect(await response.json()).toMatchObject({
    data: { page: null, comic: { chapters: [], credits: [] } },
    errors: [{ path: ["page", "chapter"] }],
  });
});

it("offers GraphiQL on the local development host only", async () => {
  const headers = { accept: "text/html" };
  const local = await exports.default.fetch(
    "http://localhost:8787/comics/graphql",
    { headers },
  );
  expect(local.headers.get("content-type")).toContain("text/html");
  expect(await local.text()).toContain("GraphiQL");
  const internal = await exports.default.fetch(endpoint, { headers });
  expect(await internal.text()).not.toContain("GraphiQL");
});

it("rejects unsupported literal values", () => {
  expect(() => scalars.ComicRole.coerceOutputValue("unknown")).toThrow(
    "Invalid ComicRole value",
  );
});

it("rejects an invalid GraphQL field", async () => {
  const response = await exports.default.fetch(
    post("{ comics { invalidField } }"),
  );
  expect(await response.json()).toMatchObject({
    errors: [expect.objectContaining({ message: expect.any(String) })],
  });
});

it("leaves Novels and unrelated routes unregistered", async () => {
  for (const path of ["/novels/graphql", "/graphql", "/comics/graphql/extra"]) {
    const response = await exports.default.fetch(new URL(path, endpoint));
    expect(response.status).toBe(404);
  }
});
