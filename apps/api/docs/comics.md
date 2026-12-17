# Comics module

## Read a chapter

Start `pn dev:api` from the workspace root and run this query in [GraphiQL](http://localhost:8787/comics/graphql).

```graphql
query ReadChapter {
  chapter(id: "77Pbvn95Tz") {
    comic {
      title
      chapters {
        id
        title
      }
    }
    pages {
      id
      imageUrl
      imageWidth
      imageHeight
      backgroundTexture
    }
  }
}
```

Expect _Forbidden Treasures_, all three chapter titles in reading order, and only the three pages of the selected chapter.

## Queries and relationships

The [Worker entry point](../src/index.ts) dispatches by exact path. The [Comics schema](../src/modules/comics/schema.graphql), resolvers and [repository](../src/modules/comics/repository.ts) belong to one module. A future Novels endpoint can register a separate schema and repository.

| Root | Available relationships |
| --- | --- |
| `comics`, `comic(id:)` | Chapters in reading order and credits grouped by contributor with distinct roles. |
| `chapter(id:)` | Parent comic, pages and chapter-specific credits. |
| `page(id:)` | Parent chapter and its comic. |
| `user(id:)` | Profile, mock preferences and works in catalog order with distinct roles per work. |
| `recommendations`, `recommendation(id:)` | Comics in editorial order. |
| `advertisements`, `advertisement(id:)` | Image and call to action. |

A missing ID returns `null`. A known parent with no matching children returns an empty list. Check both `data` and `errors` in the response. The advertisements list and comic credits can fail independently of the rest of a query.

## Maintaining the contract

Run the following commands from `apps/api`. Commit regenerated files alongside the changes that produced them.

- Edit the schema, run `pn codegen` and update the resolvers. [GraphQL Code Generator](../codegen.ts) uses local SDL and maps parent objects to repository records. The [scalar definitions in `@hyse/contracts/comics`](../../../packages/contracts/src/comics.ts) preserve literal values such as `comics:writer` and `single-panel`.
- Check the [web operations](../../comics/src/graphql/) against the same schema with `pn -C ../comics codegen:check`. Update the operations as needed and run `pn -C ../comics codegen` to regenerate the client documents. Both generators run offline.
- The API owns the [in-memory catalog](../src/modules/comics/mocks/catalog.ts). The [legacy REST catalog](../../comics/src/routes/api/-catalog.ts) is a frozen reference for the 14 REST operations. Run `pn test` to detect differences during migration. Remove the reference with the REST routes in stage 3.
- Run `pn type:check` to regenerate the local Worker environment types and check TypeScript. These environment types are independent of the GraphQL resolver types.
