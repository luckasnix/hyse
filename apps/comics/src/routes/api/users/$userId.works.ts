import { createFileRoute } from "@tanstack/react-router";
import type { UserRoles } from "#/types/users.ts";
import * as catalog from "../-catalog.ts";

export const Route = createFileRoute("/api/users/$userId/works")({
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

        const rolesByComicId = catalog.credits.reduce(
          (currentRolesByComicId, currentCredit) => {
            if (currentCredit.userId !== userId) {
              return currentRolesByComicId;
            }

            const chapter = catalog.chapters.find(
              (currentChapter) => currentChapter.id === currentCredit.chapterId,
            );

            if (!chapter) {
              return currentRolesByComicId;
            }

            const currentRoles =
              currentRolesByComicId.get(chapter.comicId) ??
              new Set<UserRoles>();

            for (const role of currentCredit.roles) {
              currentRoles.add(role);
            }

            currentRolesByComicId.set(chapter.comicId, currentRoles);

            return currentRolesByComicId;
          },
          new Map<string, Set<UserRoles>>(),
        );

        const works = catalog.comics
          .map((comic) => {
            const roles = rolesByComicId.get(comic.id);

            if (!roles) {
              return null;
            }

            return {
              comic,
              roles: Array.from(roles),
            };
          })
          .filter((currentWork) => currentWork !== null);

        return Response.json(works);
      },
    },
  },
});
