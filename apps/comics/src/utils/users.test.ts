import { describe, expect, it } from "vitest";
import { multiRoleCreditMock, writerCreditMock } from "#/mocks/credits.ts";
import { multiRoleWorkMock, writerWorkMock } from "#/mocks/works.ts";

import {
  keyFromCredit,
  keyFromUserComicWork,
  roleLabelFromCredit,
  roleLabelFromUserComicWork,
  rolesFromCredit,
  rolesFromUserComicWork,
} from "./users.ts";

describe("rolesFromCredit()", () => {
  it("returns the roles array for single-role credits", () => {
    expect(rolesFromCredit(writerCreditMock)).toEqual(["comics:writer"]);
  });

  it("returns the roles array for multi-role credits", () => {
    expect(rolesFromCredit(multiRoleCreditMock)).toEqual([
      "comics:writer",
      "comics:editor",
    ]);
  });
});

describe("roleLabelFromCredit()", () => {
  it("maps and joins role label translation keys", () => {
    expect(roleLabelFromCredit(multiRoleCreditMock)).toBe(
      "roles.writer, roles.editor",
    );
  });
});

describe("keyFromCredit()", () => {
  it("builds a stable key from the user id and roles", () => {
    expect(keyFromCredit(multiRoleCreditMock)).toBe(
      `${multiRoleCreditMock.user.id}:comics:writer,comics:editor`,
    );
  });
});

describe("rolesFromUserComicWork()", () => {
  it("returns the roles array for single-role works", () => {
    expect(rolesFromUserComicWork(writerWorkMock)).toEqual(["comics:writer"]);
  });

  it("returns the roles array for multi-role works", () => {
    expect(rolesFromUserComicWork(multiRoleWorkMock)).toEqual([
      "comics:writer",
      "comics:editor",
    ]);
  });
});

describe("roleLabelFromUserComicWork()", () => {
  it("maps and joins role label translation keys", () => {
    expect(roleLabelFromUserComicWork(multiRoleWorkMock)).toBe(
      "roles.writer, roles.editor",
    );
  });
});

describe("keyFromUserComicWork()", () => {
  it("builds a stable key from the comic id and roles", () => {
    expect(keyFromUserComicWork(multiRoleWorkMock)).toBe(
      `${multiRoleWorkMock.comic.id}:comics:writer,comics:editor`,
    );
  });
});
