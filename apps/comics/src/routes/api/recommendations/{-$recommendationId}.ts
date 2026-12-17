import { createFileRoute } from "@tanstack/react-router";
import * as catalog from "../-catalog.ts";

export const Route = createFileRoute(
  "/api/recommendations/{-$recommendationId}",
)({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { recommendationId } = params;

        if (recommendationId) {
          const recommendation = catalog.recommendations.find(
            (currentRecommendation) =>
              currentRecommendation.id === recommendationId,
          );

          if (!recommendation) {
            return Response.json(
              { message: "Recommendation not found" },
              { status: 404 },
            );
          }

          return Response.json(recommendation);
        }

        return Response.json(catalog.recommendations);
      },
    },
  },
});
