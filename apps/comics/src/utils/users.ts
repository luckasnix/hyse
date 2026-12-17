import { roleLabelsFrom } from "#/constants/users.ts";
import type { CreditItemFragment } from "#/graphql/generated/graphql.ts";
import type { ProfileWork } from "#/types/users.ts";

export const rolesFromCredit = (credit: CreditItemFragment) => {
  return credit.roles;
};

export const roleLabelFromCredit = (credit: CreditItemFragment) => {
  return rolesFromCredit(credit)
    .map((role) => roleLabelsFrom[role])
    .join(", ");
};

export const keyFromCredit = (credit: CreditItemFragment) => {
  return `${credit.user.id}:${rolesFromCredit(credit).join(",")}`;
};

export const rolesFromUserComicWork = (work: ProfileWork) => {
  return work.roles;
};

export const roleLabelFromUserComicWork = (work: ProfileWork) => {
  return rolesFromUserComicWork(work)
    .map((role) => roleLabelsFrom[role])
    .join(", ");
};

export const keyFromUserComicWork = (work: ProfileWork) => {
  return `${work.comic.id}:${rolesFromUserComicWork(work).join(",")}`;
};
