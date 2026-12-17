import { createFileRoute } from "@tanstack/react-router";
import * as catalog from "../-catalog.ts";

export const Route = createFileRoute("/api/comics/$comicId/chapters")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { comicId } = params;

        const chapters = catalog.chapters.filter(
          (currentChapter) => currentChapter.comicId === comicId,
        );

        return Response.json(chapters);
      },
    },
  },
});
