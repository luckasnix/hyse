import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { cleanup, render } from "vitest-browser-react/pure";
import {
  chapterCreditsMock,
  creditWithoutAvatarMock,
  multiRoleCreditMock,
  pencillerCreditMock,
  writerCreditMock,
} from "#/mocks/credits.ts";

import { CreditList } from "./credit-list.tsx";

afterEach(cleanup);

const onCreditClickSpy = vi.fn();

describe("<CreditList />", () => {
  it("renders the empty state when there are no credits", async () => {
    await render(<CreditList credits={[]} onCreditClick={onCreditClickSpy} />);

    await expect
      .element(page.getByText("No credits found"))
      .toBeInTheDocument();
  });

  it("renders the usernames and role labels", async () => {
    await render(
      <CreditList
        credits={chapterCreditsMock}
        onCreditClick={onCreditClickSpy}
      />,
    );

    await expect
      .element(page.getByText(`@${writerCreditMock.user.username}`))
      .toBeInTheDocument();
    await expect.element(page.getByText("Writer")).toBeInTheDocument();
    await expect
      .element(page.getByText(`@${pencillerCreditMock.user.username}`))
      .toBeInTheDocument();
    await expect.element(page.getByText("Penciller")).toBeInTheDocument();
  });

  it("renders combined role labels", async () => {
    await render(
      <CreditList
        credits={[multiRoleCreditMock]}
        onCreditClick={onCreditClickSpy}
      />,
    );

    await expect
      .element(page.getByText(`@${multiRoleCreditMock.user.username}`))
      .toBeInTheDocument();
    await expect.element(page.getByText("Writer, Editor")).toBeInTheDocument();
  });

  it("calls onCreditClick with the user ID when a credit is clicked", async () => {
    const user = userEvent.setup();

    await render(
      <CreditList
        credits={chapterCreditsMock}
        onCreditClick={onCreditClickSpy}
      />,
    );

    await user.click(page.getByText(`@${writerCreditMock.user.username}`));

    expect(onCreditClickSpy).toHaveBeenCalledWith(writerCreditMock.user.id);

    await user.click(page.getByText(`@${pencillerCreditMock.user.username}`));

    expect(onCreditClickSpy).toHaveBeenCalledWith(pencillerCreditMock.user.id);
  });

  it("renders a fallback avatar when avatarUrl is null", async () => {
    await render(
      <CreditList
        credits={[creditWithoutAvatarMock]}
        onCreditClick={onCreditClickSpy}
      />,
    );

    await expect
      .element(page.getByRole("img"))
      .toHaveAttribute("src", "/fallbacks/avatar.webp");
  });
});
