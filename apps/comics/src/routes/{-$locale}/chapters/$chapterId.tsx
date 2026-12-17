import { createFileRoute } from "@tanstack/react-router";

import { ComicProvider } from "#/contexts/comic.tsx";
import { ComicReaderSection } from "#/sections/comic-reader-section.tsx";
import { readChapter } from "#/services/comics.ts";

const ChapterRoute = () => {
  const { id, comic, pages } = Route.useLoaderData();

  return (
    <ComicProvider
      comic={comic}
      chapters={comic.chapters}
      pages={pages}
      currentComicId={comic.id}
      currentChapterId={id}
    >
      {/* Reset the carousel and pagination when switching chapters. */}
      <ComicReaderSection key={id} />
    </ComicProvider>
  );
};

export const Route = createFileRoute("/{-$locale}/chapters/$chapterId")({
  component: ChapterRoute,
  loader: ({ context, params: { chapterId } }) =>
    context.queryClient.query({
      queryKey: ["chapter", chapterId],
      queryFn: () => readChapter({ data: { id: chapterId } }),
    }),
});
