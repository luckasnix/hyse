import { createFileRoute } from "@tanstack/react-router";
import * as catalog from "../-catalog.ts";

export const Route = createFileRoute("/api/pages/$pageId")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { pageId } = params;

        const page = catalog.pages.find(
          (currentPage) => currentPage.id === pageId,
        );

        if (!page) {
          return Response.json({ message: "Page not found" }, { status: 404 });
        }

        return Response.json(page);
      },
    },
  },
});
