import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { cleanup, render } from "vitest-browser-react/pure";
import {
  multiRoleWorkMock,
  pencillerWorkMock,
  userWorksMock,
  writerWorkMock,
} from "#/mocks/works.ts";

import { UserWorkList } from "./user-work-list.tsx";

const onWorkClickSpy = vi.fn();

afterEach(async () => {
  await cleanup();
  onWorkClickSpy.mockClear();
});

describe("<UserWorkList />", () => {
  it("renders the empty state when there are no works", async () => {
    await render(<UserWorkList works={[]} onWorkClick={onWorkClickSpy} />);

    await expect.element(page.getByText("No works found")).toBeInTheDocument();
  });

  it("renders the comic titles and role labels", async () => {
    await render(
      <UserWorkList works={userWorksMock} onWorkClick={onWorkClickSpy} />,
    );

    await expect
      .element(page.getByText(writerWorkMock.comic.title))
      .toBeInTheDocument();
    await expect.element(page.getByText("Writer")).toBeInTheDocument();
    await expect
      .element(page.getByText(pencillerWorkMock.comic.title))
      .toBeInTheDocument();
    await expect.element(page.getByText("Penciller")).toBeInTheDocument();
  });

  it("renders combined role labels", async () => {
    await render(
      <UserWorkList works={[multiRoleWorkMock]} onWorkClick={onWorkClickSpy} />,
    );

    await expect
      .element(page.getByText(multiRoleWorkMock.comic.title))
      .toBeInTheDocument();
    await expect.element(page.getByText("Writer, Editor")).toBeInTheDocument();
  });

  it("calls onWorkClick with the comic ID when a work is clicked", async () => {
    const user = userEvent.setup();

    await render(
      <UserWorkList works={userWorksMock} onWorkClick={onWorkClickSpy} />,
    );

    await user.click(page.getByText(writerWorkMock.comic.title));

    expect(onWorkClickSpy).toHaveBeenCalledWith(writerWorkMock.comic.id);

    await user.click(page.getByText(pencillerWorkMock.comic.title));

    expect(onWorkClickSpy).toHaveBeenCalledWith(pencillerWorkMock.comic.id);
  });

  it("renders the comic thumbnail", async () => {
    await render(
      <UserWorkList works={[writerWorkMock]} onWorkClick={onWorkClickSpy} />,
    );

    await expect
      .element(
        page.getByRole("img", {
          name: `${writerWorkMock.comic.title} thumbnail`,
        }),
      )
      .toHaveAttribute("src", writerWorkMock.comic.thumbnailUrl);
  });
});
