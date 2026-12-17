import type { ComicRole, SupportedLanguage } from "@hyse/contracts/comics";
import type { ProfileQuery } from "#/graphql/generated/graphql.ts";

export type { SupportedLanguage } from "@hyse/contracts/comics";
export type UserRoles = ComicRole;
export type ProfileWork = NonNullable<ProfileQuery["user"]>["works"][number];

export type ThemePreference = "system" | "light" | "dark";

export type ReadingAxis = "horizontal" | "vertical";

export type UserPreferences = {
  theme: ThemePreference;
  readingAxis: ReadingAxis;
};

export type User = {
  profile: { preferredLanguage: SupportedLanguage };
  preferences: UserPreferences;
};
