import { vi } from "vitest";

export const env = { HYSE_API: { fetch: vi.fn<typeof fetch>() } };
