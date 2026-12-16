import {
  advertisementCtaPositionValues,
  comicGenreValues,
  comicRoleValues,
  comicStructureValues,
  contentWarningValues,
  pageBackgroundTextureValues,
  supportedLanguageValues,
} from "@hyse/contracts/comics";
import { GraphQLError, GraphQLScalarType } from "graphql";

// Preserve wire values that aren't legal GraphQL enum names (e.g. comics:writer).
const stringScalar = <T extends string>(name: string, values: readonly T[]) => {
  const coerce = (value: unknown) => {
    const match = values.find((candidate) => candidate === value);
    if (match === undefined) {
      throw new GraphQLError(`Invalid ${name} value`);
    }
    return match;
  };
  return new GraphQLScalarType({
    name,
    coerceOutputValue: coerce,
    coerceInputValue: coerce,
  });
};

export const scalars = {
  AdvertisementCtaPosition: stringScalar(
    "AdvertisementCtaPosition",
    advertisementCtaPositionValues,
  ),
  ComicGenre: stringScalar("ComicGenre", comicGenreValues),
  ComicRole: stringScalar("ComicRole", comicRoleValues),
  ComicStructure: stringScalar("ComicStructure", comicStructureValues),
  ContentWarning: stringScalar("ContentWarning", contentWarningValues),
  PageBackgroundTexture: stringScalar(
    "PageBackgroundTexture",
    pageBackgroundTextureValues,
  ),
  SupportedLanguage: stringScalar("SupportedLanguage", supportedLanguageValues),
};
