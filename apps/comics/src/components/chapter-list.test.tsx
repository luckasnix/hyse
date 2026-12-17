import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { cleanup, render } from "vitest-browser-react/pure";
import {
  openingChapterMock,
  orderedChaptersMock,
  secondChapterMock,
} from "#/mocks/chapters.ts";

import { ChapterList } from "./chapter-list.tsx";

afterEach(cleanup);

const onChapterClickSpy = vi.fn();

const getChapterItems = () =>
  page.getByRole("list").getByRole("button").elements();

describe("<ChapterList />", () => {
  it("renders the empty state when there are no chapters", async () => {
    await render(
      <ChapterList
        chapters={[]}
        selectedChapterId={null}
        onChapterClick={onChapterClickSpy}
      />,
    );

    await expect
      .element(page.getByText("No chapters found"))
      .toBeInTheDocument();
    await expect
      .element(page.getByRole("button", { name: "Reverse order" }))
      .not.toBeInTheDocument();
  });

  it("does not show the reverse button for one chapter", async () => {
    await render(
      <ChapterList
        chapters={[openingChapterMock]}
        selectedChapterId={null}
        onChapterClick={onChapterClickSpy}
      />,
    );

    await expect
      .element(page.getByRole("button", { name: "Reverse order" }))
      .not.toBeInTheDocument();
  });

  it("renders the chapter titles and synopses", async () => {
    await render(
      <ChapterList
        chapters={orderedChaptersMock}
        selectedChapterId={null}
        onChapterClick={onChapterClickSpy}
      />,
    );

    for (const chapter of orderedChaptersMock) {
      await expect.element(page.getByText(chapter.title)).toBeInTheDocument();
      await expect
        .element(page.getByText(chapter.synopsis))
        .toBeInTheDocument();
    }
  });

  it("highlights the selected chapter", async () => {
    const selectedId = secondChapterMock.id;

    await render(
      <ChapterList
        chapters={orderedChaptersMock}
        selectedChapterId={selectedId}
        onChapterClick={onChapterClickSpy}
      />,
    );

    expect(getChapterItems()[1]).toHaveClass("Mui-selected");
  });

  it("reverses and restores the chapters while preserving their numbers and input", async () => {
    const user = userEvent.setup();
    const originalIds = orderedChaptersMock.map((chapter) => chapter.id);

    await render(
      <ChapterList
        chapters={orderedChaptersMock}
        selectedChapterId={null}
        onChapterClick={onChapterClickSpy}
      />,
    );

    const reverseButton = page.getByRole("button", { name: "Reverse order" });
    const chapterTitles = () =>
      getChapterItems().map(
        (item) => item.querySelector(".MuiListItemText-primary")?.textContent,
      );
    const chapterNumbers = () =>
      getChapterItems().map(
        (item) => item.querySelector(".MuiAvatar-root")?.textContent,
      );

    expect(chapterTitles()).toEqual(
      orderedChaptersMock.map((chapter) => chapter.title),
    );
    expect(chapterNumbers()).toEqual(["1", "2"]);
    await expect
      .element(reverseButton)
      .toHaveAttribute("aria-pressed", "false");

    await user.click(reverseButton);

    expect(chapterTitles()).toEqual(
      orderedChaptersMock.map((chapter) => chapter.title).reverse(),
    );
    expect(chapterNumbers()).toEqual(["2", "1"]);
    expect(orderedChaptersMock.map((chapter) => chapter.id)).toEqual(
      originalIds,
    );
    await expect.element(reverseButton).toHaveAttribute("aria-pressed", "true");

    await user.click(reverseButton);

    expect(chapterTitles()).toEqual(
      orderedChaptersMock.map((chapter) => chapter.title),
    );
    expect(chapterNumbers()).toEqual(["1", "2"]);
    await expect
      .element(reverseButton)
      .toHaveAttribute("aria-pressed", "false");
  });

  it("calls onChapterClick with the chapter ID when a chapter is clicked", async () => {
    const user = userEvent.setup();

    await render(
      <ChapterList
        chapters={orderedChaptersMock}
        selectedChapterId={null}
        onChapterClick={onChapterClickSpy}
      />,
    );

    await user.click(page.getByText(openingChapterMock.title));

    expect(onChapterClickSpy).toHaveBeenCalledWith(openingChapterMock.id);
    await user.click(page.getByText(secondChapterMock.title));

    expect(onChapterClickSpy).toHaveBeenCalledWith(secondChapterMock.id);
  });

  it("keeps selection and click targets after reversing the chapters", async () => {
    const user = userEvent.setup();

    await render(
      <ChapterList
        chapters={orderedChaptersMock}
        selectedChapterId={secondChapterMock.id}
        onChapterClick={onChapterClickSpy}
      />,
    );

    await user.click(page.getByRole("button", { name: "Reverse order" }));

    expect(getChapterItems()[0]).toHaveClass("Mui-selected");

    await user.click(page.getByText(secondChapterMock.title));

    expect(onChapterClickSpy).toHaveBeenLastCalledWith(secondChapterMock.id);
  });
});
