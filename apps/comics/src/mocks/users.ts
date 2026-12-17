import type {
  CreditItemFragment,
  ProfileQuery,
} from "#/graphql/generated/graphql.ts";
import type { User } from "#/types/users.ts";
import { userWorksMock } from "./works.ts";

type Reader = User & { profile: CreditItemFragment["user"] };

export const defaultUserMock: Reader = {
  profile: {
    id: "Y7kVx9nP2cBa",
    username: "rowanvale",
    avatarUrl: "https://cdn.example.com/users/rowanvale/avatar.webp",
    preferredLanguage: "en-US",
  },
  preferences: { theme: "light", readingAxis: "vertical" },
};

export const brazilianUserMock: Reader = {
  profile: {
    id: "d3RT8aV9JqWm",
    username: "linaprado",
    avatarUrl: "https://cdn.example.com/users/linaprado/avatar.webp",
    preferredLanguage: "pt-BR",
  },
  preferences: { theme: "system", readingAxis: "vertical" },
};

export const horizontalReaderMock: Reader = {
  ...defaultUserMock,
  preferences: { ...defaultUserMock.preferences, readingAxis: "horizontal" },
};

export const publicProfileMock: NonNullable<ProfileQuery["user"]>["profile"] = {
  username: defaultUserMock.profile.username,
  avatarUrl: defaultUserMock.profile.avatarUrl,
  displayName: "Rowan Vale",
  coverUrl: "https://cdn.example.com/users/rowanvale/cover.webp",
  socialLinks: { x: null, instagram: "https://social.example.com/rowanvale" },
};

export const profileWithWorksMock: NonNullable<ProfileQuery["user"]> = {
  profile: publicProfileMock,
  works: userWorksMock,
};
