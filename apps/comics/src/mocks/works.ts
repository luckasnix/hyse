import type { ProfileWork } from "#/types/users.ts";

import {
  easternComicThumbnailMock,
  westernComicThumbnailMock,
} from "./comics.ts";

export const writerWorkMock: ProfileWork = {
  comic: easternComicThumbnailMock,
  roles: ["comics:writer"],
};

export const pencillerWorkMock: ProfileWork = {
  comic: westernComicThumbnailMock,
  roles: ["comics:penciller"],
};

export const multiRoleWorkMock: ProfileWork = {
  comic: easternComicThumbnailMock,
  roles: ["comics:writer", "comics:editor"],
};

export const userWorksMock = [writerWorkMock, pencillerWorkMock];
