import { createFileRoute } from "@tanstack/react-router";
import * as catalog from "../-catalog.ts";

export const Route = createFileRoute("/api/users/$userId")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { userId } = params;

        const user = catalog.users.find(
          (currentUser) => currentUser.profile.id === userId,
        );

        if (!user) {
          return Response.json({ message: "User not found" }, { status: 404 });
        }

        return Response.json(user);
      },
    },
  },
});
