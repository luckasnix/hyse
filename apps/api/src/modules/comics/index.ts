import { createSchema, createYoga } from "graphql-yoga";
import type { ComicsContext, ComicsRepository } from "./repository.ts";
import { resolvers } from "./resolvers.ts";
import typeDefs from "./schema.graphql";

export const comicsEndpoint = "/comics/graphql";

export const createComicsApi = (repository: ComicsRepository) =>
  createYoga({
    graphqlEndpoint: comicsEndpoint,
    schema: createSchema<ComicsContext>({ typeDefs, resolvers }),
    context: { repository },
    cors: false,
    graphiql: (request) =>
      ["localhost", "127.0.0.1"].includes(new URL(request.url).hostname),
    landingPage: false,
  });
