import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { renderHook } from "vitest-browser-react/pure";
import { defaultReaderMock } from "#/mocks/reader.ts";

import { ComicProvider, useComic } from "./comic.tsx";

const wrapper = ({ children }: { children: ReactNode }) => (
  <ComicProvider {...defaultReaderMock}>{children}</ComicProvider>
);

describe("ComicContext", () => {
  it("provides the comic context value through ComicProvider", async () => {
    const { result } = await renderHook(() => useComic(), { wrapper });

    expect(result.current).toEqual(defaultReaderMock);
    expect(result.current.comic).toBe(defaultReaderMock.comic);
    expect(result.current.chapters).toBe(defaultReaderMock.chapters);
    expect(result.current.pages).toBe(defaultReaderMock.pages);
  });

  it("throws when accessed outside ComicProvider", async () => {
    await expect(renderHook(() => useComic())).rejects.toThrow(
      "The hook 'useComic' must be used inside 'ComicProvider'.",
    );
  });
});
