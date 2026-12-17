import type { HomeQuery } from "#/graphql/generated/graphql.ts";

export type { AdvertisementCtaPosition } from "@hyse/contracts/comics";
export type { AdvertisementCtaTone } from "#/graphql/generated/graphql.ts";
export type Advertisement = NonNullable<HomeQuery["advertisements"]>[number];
