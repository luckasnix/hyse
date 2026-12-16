import { comicsEndpoint, createComicsApi } from "./modules/comics/index.ts";
import { createMockRepository } from "./modules/comics/mock-repository.ts";
import { catalog } from "./modules/comics/mocks/catalog.ts";

const comics = createComicsApi(createMockRepository(catalog));

export default {
  fetch(request) {
    if (new URL(request.url).pathname === comicsEndpoint) {
      return comics.fetch(request);
    }
    return new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler;
