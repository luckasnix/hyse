import { createFileRoute } from "@tanstack/react-router";
import * as catalog from "../-catalog.ts";

export const Route = createFileRoute("/api/chapters/$chapterId/credits")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { chapterId } = params;

        const credits = catalog.credits
          .filter((currentCredit) => currentCredit.chapterId === chapterId)
          .map((currentCredit) => {
            const user = catalog.users.find(
              (currentUser) => currentUser.profile.id === currentCredit.userId,
            );

            if (!user) {
              return null;
            }

            return {
              user: user.profile,
              roles: currentCredit.roles,
            };
          })
          .filter((currentCredit) => currentCredit !== null);

        return Response.json(credits);
      },
    },
  },
});
