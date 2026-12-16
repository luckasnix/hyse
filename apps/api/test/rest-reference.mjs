import { createRequire } from "node:module";

// Only the Node test setup loads TanStack routes. No frontend server or port is required.
const load = createRequire(import.meta.url);

const get = async (path, params = {}) => {
  const { Route } = load(`../../comics/src/routes/api/${path}.ts`);
  const response = await Route.options.server.handlers.GET({ params });
  if (!response.ok) {
    throw new Error(`${path} returned ${response.status}`);
  }
  return response.json();
};

export default async function setup({ provide }) {
  const comic =
    "id structure orientation direction genres contentWarnings title synopsis thumbnailUrl coverUrl";
  const chapter = "id comicId title synopsis";
  const page = "id chapterId imageUrl imageWidth imageHeight backgroundTexture";
  const profile =
    "id username displayName avatarUrl coverUrl preferredLanguage roles socialLinks { x instagram }";
  const credit = `roles user { ${profile} }`;
  const recommendation = `id title comics { ${comic} }`;
  const ad = "id imageUrl cta { url label position tone }";

  const cases = [];
  const collection = async (route, field, selection) => {
    const records = await get(route);
    cases.push({
      route,
      query: `{ result: ${field} { ${selection} } }`,
      expected: records,
    });
    return records.map((record) => record.id);
  };
  const byId = async (route, key, ids, field, selection, relation) => {
    const lookup = relation
      ? `result: ${relation} { ${selection} }`
      : selection;
    const query = `query ById($id: ID!) { result: ${field}(id: $id) { ${lookup} } }`;
    for (const id of ids) {
      const value = await get(route, { [key]: id });
      cases.push({
        route,
        id,
        query,
        expected: relation ? { result: value } : value,
      });
    }
  };

  const comicIds = await collection("comics/{-$comicId}", "comics", comic);
  await byId("comics/{-$comicId}", "comicId", comicIds, "comic", comic);
  await byId(
    "comics/$comicId.chapters",
    "comicId",
    comicIds,
    "comic",
    chapter,
    "chapters",
  );
  await byId(
    "comics/$comicId.credits",
    "comicId",
    comicIds,
    "comic",
    credit,
    "credits",
  );

  const { chaptersMock, pagesMock } = load("../../comics/src/mocks/comics.ts");
  const chapterIds = chaptersMock.map((record) => record.id);
  await byId(
    "chapters/$chapterId",
    "chapterId",
    chapterIds,
    "chapter",
    chapter,
  );
  await byId(
    "chapters/$chapterId.pages",
    "chapterId",
    chapterIds,
    "chapter",
    page,
    "pages",
  );
  await byId(
    "chapters/$chapterId.credits",
    "chapterId",
    chapterIds,
    "chapter",
    credit,
    "credits",
  );
  await byId(
    "pages/$pageId",
    "pageId",
    pagesMock.map((record) => record.id),
    "page",
    page,
  );

  const { usersMock } = load("../../comics/src/mocks/users.ts");
  const userIds = usersMock.map((user) => user.profile.id);
  await byId(
    "users/$userId",
    "userId",
    userIds,
    "user",
    `profile { ${profile} } preferences { theme readingAxis }`,
  );
  await byId(
    "users/$userId.works",
    "userId",
    userIds,
    "user",
    `roles comic { ${comic} }`,
    "works",
  );

  const recommendations = "recommendations/{-$recommendationId}";
  const recommendationIds = await collection(
    recommendations,
    "recommendations",
    recommendation,
  );
  await byId(
    recommendations,
    "recommendationId",
    recommendationIds,
    "recommendation",
    recommendation,
  );

  const advertisements = "advertisements/{-$advertisementId}";
  const advertisementIds = await collection(
    advertisements,
    "advertisements",
    ad,
  );
  await byId(
    advertisements,
    "advertisementId",
    advertisementIds,
    "advertisement",
    ad,
  );
  provide("rest", cases);
}
