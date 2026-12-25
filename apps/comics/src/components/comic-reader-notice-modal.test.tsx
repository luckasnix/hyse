import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { cleanup, render } from "vitest-browser-react/pure";

import { ComicReaderNoticeModal } from "./comic-reader-notice-modal.tsx";

afterEach(cleanup);

describe("<ComicReaderNoticeModal />", () => {
  it("shows the reading direction again when a new chapter opens", async () => {
    const { rerender } = await render(
      <ComicReaderNoticeModal key="1" direction="western" />,
    );
    const dialog = page.getByRole("dialog", {
      name: "Before you start reading",
    });

    await expect
      .element(dialog.getByText(/left to right.*right arrow \(→\)/))
      .toBeVisible();
    await page.getByRole("button", { name: "Got it" }).click();
    await expect.element(dialog).not.toBeInTheDocument();

    await rerender(<ComicReaderNoticeModal key="2" direction="eastern" />);
    await expect
      .element(dialog.getByText(/right to left.*left arrow \(←\)/))
      .toBeVisible();
  });
});
