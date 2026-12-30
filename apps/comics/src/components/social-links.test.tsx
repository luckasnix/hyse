import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { cleanup, render } from "vitest-browser-react/pure";

import { easternComicMock } from "#/mocks/comics.ts";

import { SocialLinks } from "./social-links.tsx";

afterEach(cleanup);

const { title } = easternComicMock;
const x = "https://social.example.com/x/night-rail";
const instagram = "https://social.example.com/instagram/night-rail";

describe("<SocialLinks />", () => {
  it("opens the named links in a new tab in X and Instagram order", async () => {
    await render(<SocialLinks name={title} links={{ x, instagram }} />);

    const links = page.getByRole("link").elements();
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAccessibleName(`${title} on X`);
    expect(links[0]).toHaveAttribute("href", x);
    expect(links[1]).toHaveAccessibleName(`${title} on Instagram`);
    expect(links[1]).toHaveAttribute("href", instagram);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it.each([
    { network: "X", links: { x, instagram: null } },
    { network: "Instagram", links: { x: null, instagram } },
  ])(
    "renders only $network when it is the sole link",
    async ({ network, links }) => {
      await render(<SocialLinks name={title} links={links} />);

      const link = page.getByRole("link");
      await expect.element(link).toHaveAccessibleName(`${title} on ${network}`);
    },
  );

  it("omits the entire row when there are no links", async () => {
    const { container } = await render(
      <SocialLinks name={title} links={{ x: null, instagram: null }} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
