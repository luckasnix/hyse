import { createFileRoute } from "@tanstack/react-router";
import * as catalog from "../-catalog.ts";

export const Route = createFileRoute("/api/chapters/$chapterId/pages")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { chapterId } = params;

        const pages = catalog.pages.filter(
          (currentPage) => currentPage.chapterId === chapterId,
        );

        return Response.json(pages);
      },
    },
  },
});
