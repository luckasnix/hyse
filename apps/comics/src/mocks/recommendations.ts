import type { HomeQuery } from "#/graphql/generated/graphql.ts";

import {
  easternComicMock,
  easternComicThumbnailMock,
  westernComicMock,
  westernComicThumbnailMock,
} from "./comics.ts";

type Recommendation = HomeQuery["recommendations"][number];

export const featuredComicMock = {
  ...easternComicThumbnailMock,
  synopsis: easternComicMock.synopsis,
};
const newReleaseMock = {
  ...westernComicThumbnailMock,
  synopsis: westernComicMock.synopsis,
};

export const featuredRecommendationMock: Recommendation = {
  id: "staff-picks",
  title: "Staff picks",
  comics: [featuredComicMock, newReleaseMock],
};

export const newReleasesRecommendationMock: Recommendation = {
  id: "new-releases",
  title: "New releases",
  comics: [newReleaseMock],
};

export const homeRecommendationsMock = [
  featuredRecommendationMock,
  newReleasesRecommendationMock,
];
