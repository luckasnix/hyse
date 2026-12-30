import assert from "node:assert/strict";
import { before, test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

const origin = "http://localhost:3001";

// Vite can start accepting requests before Wrangler registers the service binding.
before(async () => {
  // After an abrupt exit, Miniflare can keep the previous registration for 90 seconds.
  const signal = AbortSignal.timeout(120_000);
  while (!signal.aborted) {
    const response = await fetch(`${origin}/en-US`, {
      headers: { accept: "text/html" },
      signal,
    }).catch(() => null);
    await response?.body?.cancel();
    if (response?.ok) {
      return;
    }
    await delay(1000);
  }
  throw new Error(
    "Comics and the API did not become ready. Start both Workers with pn dev:comics.",
  );
});

test("direct requests render the requested data and return real 404s", async () => {
  for (const [path, content] of [
    ["/en-US", "Trending now"],
    ["/pt-BR/comics/QhbGUrW2", "Metaverse Cavalry"],
    ["/en-US/chapters/77Pbvn95Tz", 'data-page-id="F4dhc2moeLqL"'],
    ["/en-US/users/xhMmYL0qjhVK", "Kasnix"],
  ]) {
    const response = await fetch(origin + path, {
      headers: { accept: "text/html" },
    });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const markup = html.replaceAll(/<script\b[^>]*>.*?<\/script>/gs, "");
    assert.ok(markup.includes(content), path);
    assert.doesNotMatch(html, /hyse-api|\/comics\/graphql/);
  }
  for (const collection of ["comics", "chapters", "users"]) {
    const response = await fetch(`${origin}/en-US/${collection}/missing`);
    assert.equal(response.status, 404, collection);
    assert.match(await response.text(), /Page not found/);
  }
});

test("client navigation reuses loaders and loads chapter credits only when opened", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ locale: "en-US" });
  const calls = [];
  const errors = [];
  const documents = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    const type = request.resourceType();
    if (type === "document") {
      documents.push(new URL(request.url()).pathname);
    }
    if (type === "fetch" || type === "xhr") {
      calls.push(request.url());
    }
  });
  const expectCalls = (count) => {
    assert.equal(calls.length, count, calls.join(", "));
    for (const url of calls) {
      assert.ok(url.startsWith(`${origin}/_serverFn/`), url);
    }
    calls.length = 0;
  };
  const button = (name) => page.getByRole("button", { name, exact: true });
  const selectTab = (name) => page.getByRole("tab", { name }).click();
  const text = (value) => page.getByText(value, { exact: true });

  await page.goto(origin, { waitUntil: "domcontentloaded" });
  await page.waitForURL(`${origin}/en-US`, { waitUntil: "domcontentloaded" });
  await text("Trending now").waitFor();
  expectCalls(0);

  await button("Read").nth(1).click();
  await text("The Jade Buddha").waitFor();
  await selectTab("Credits");
  await text("No credits found").waitFor();
  expectCalls(1);
  await selectTab("Chapters");
  await text("The Idol of Aztal'Kha").click();
  await button("Got it").click();
  await text("1 / 3").waitFor();
  await button("Next page (→)").click();
  await text("2 / 3").waitFor();
  expectCalls(1);
  await button("More (m)").click();
  await selectTab("Credits");
  await text("No credits found").waitFor();
  expectCalls(1);
  await button("Close").click();
  await button("More (m)").click();
  await selectTab("Credits");
  await text("No credits found").waitFor();
  expectCalls(0);
  await selectTab("Chapters");
  await button("Reverse order").click();
  await text("The Jade Buddha").click();
  await page.waitForURL("**/chapters/cIPaxxhdRk");
  await button("Got it").click();
  await page.locator('[data-page-id="9qCb7Grf0Z3C"]').waitFor();
  await text("1 / 3").waitFor();
  expectCalls(1);

  await button("Home").click();
  await text("Trending now").waitFor();
  expectCalls(0);
  await button("Read").first().click();
  await page.getByRole("link", { name: "Metaverse Cavalry on X" }).waitFor();
  await selectTab("Credits");
  await text("@luckasnix").waitFor();
  expectCalls(1);
  await text("@luckasnix").click();
  await text("Kasnix").waitFor();
  await page.getByRole("link", { name: "Kasnix on Instagram" }).waitFor();
  await text("Writer").waitFor();
  expectCalls(1);
  await text("Metaverse Cavalry").click();
  await text("The Knight's Departure").click();
  await button("Got it").click();
  await text("1 / 4").waitFor();
  expectCalls(1);
  await button("More (m)").click();
  await selectTab("Credits");
  await text("@luckasnix").waitFor();
  expectCalls(1);
  assert.deepEqual(documents, ["/"]);
  assert.deepEqual(errors, []);
});
