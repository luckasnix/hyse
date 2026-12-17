import Stack from "@mui/material/Stack";
import type { SxProps, Theme } from "@mui/material/styles";

import { RecommendationShelf } from "#/components/recommendation-shelf.tsx";
import type { HomeQuery } from "#/graphql/generated/graphql.ts";

const containerStyle: SxProps<Theme> = {
  width: "100%",
};

export type RecommendationsSectionProps = Readonly<{
  recommendations: HomeQuery["recommendations"];
}>;

export const RecommendationsSection = ({
  recommendations,
}: RecommendationsSectionProps) => (
  <Stack direction="column" spacing={2} sx={containerStyle}>
    {recommendations.map((recommendation) => (
      <RecommendationShelf
        key={recommendation.id}
        title={recommendation.title}
        comics={recommendation.comics}
      />
    ))}
  </Stack>
);
