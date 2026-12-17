import { env } from "cloudflare:workers";
import type { FormattedExecutionResult } from "graphql";

import type { TypedDocumentString } from "./generated/graphql.ts";

export async function execute<Result, Variables>(
  document: TypedDocumentString<Result, Variables>,
  variables: NoInfer<Variables>,
  optionalField?: readonly string[],
): Promise<Result> {
  try {
    const response = await env.HYSE_API.fetch(
      "https://hyse-api/comics/graphql",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: document.toString(), variables }),
      },
    );
    if (!response.ok) {
      throw new Error();
    }

    const { data, errors } =
      await response.json<FormattedExecutionResult<Result>>();
    // Only tolerate errors below the nullable field selected by this operation.
    if (
      !data ||
      errors?.some(
        ({ path }) =>
          !optionalField?.every((field, index) => path?.[index] === field),
      )
    ) {
      throw new Error();
    }
    return data;
  } catch {
    // Server function errors can be serialized to the browser.
    throw new Error("Failed to load Comics data.");
  }
}
