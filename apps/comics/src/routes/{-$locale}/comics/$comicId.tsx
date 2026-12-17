import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "#/layouts/page-layout.tsx";
import { ComicNavigationSection } from "#/sections/comic-navigation-section.tsx";
import { ComicOverviewSection } from "#/sections/comic-overview-section.tsx";
import { getComicDetails } from "#/services/comics.ts";

const ComicRoute = () => {
  const comic = Route.useLoaderData();

  return (
    <PageLayout>
      <ComicOverviewSection comic={comic} />
      <ComicNavigationSection
        chapters={comic.chapters}
        credits={comic.credits}
      />
    </PageLayout>
  );
};

export const Route = createFileRoute("/{-$locale}/comics/$comicId")({
  component: ComicRoute,
  loader: ({ context, params: { comicId } }) =>
    context.queryClient.query({
      queryKey: ["comic", comicId],
      queryFn: () => getComicDetails({ data: { id: comicId } }),
    }),
});
