import type { CreditItemFragment } from "#/graphql/generated/graphql.ts";

import { brazilianUserMock, defaultUserMock } from "./users.ts";

export const writerCreditMock: CreditItemFragment = {
  user: defaultUserMock.profile,
  roles: ["comics:writer"],
};

export const pencillerCreditMock: CreditItemFragment = {
  user: brazilianUserMock.profile,
  roles: ["comics:penciller"],
};

export const multiRoleCreditMock: CreditItemFragment = {
  user: writerCreditMock.user,
  roles: ["comics:writer", "comics:editor"],
};

export const creditWithoutAvatarMock: CreditItemFragment = {
  ...writerCreditMock,
  user: { ...writerCreditMock.user, avatarUrl: null },
};

export const chapterCreditsMock = [writerCreditMock, pencillerCreditMock];
