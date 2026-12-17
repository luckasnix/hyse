import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "#/layouts/page-layout.tsx";
import { UserOverviewSection } from "#/sections/user-overview-section.tsx";
import { UserWorksSection } from "#/sections/user-works-section.tsx";
import { getProfile } from "#/services/comics.ts";

const UserRoute = () => {
  const { profile, works } = Route.useLoaderData();

  return (
    <PageLayout>
      <UserOverviewSection {...profile} />
      <UserWorksSection works={works} />
    </PageLayout>
  );
};

export const Route = createFileRoute("/{-$locale}/users/$userId")({
  component: UserRoute,
  loader: ({ context, params: { userId } }) =>
    context.queryClient.query({
      queryKey: ["profile", userId],
      queryFn: () => getProfile({ data: { id: userId } }),
    }),
});
