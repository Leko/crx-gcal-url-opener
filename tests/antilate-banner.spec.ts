import { ExtensionPage } from "./ExtensionPage.js";
import { test, expect } from "./fixture.js";

test("The Antilate banner links to the site with UTM parameters", async ({
  page,
  extensionId,
}) => {
  const extPage = await ExtensionPage.from(page, extensionId);
  await page.getByTestId("antilate-banner").waitFor();
  const href = await page
    .getByTestId("antilate-banner-link")
    .getAttribute("href");
  const url = new URL(href ?? "");
  expect(url.origin).toEqual("https://antilate.leko.dev");
  expect(url.searchParams.get("utm_source")).toEqual("crx-popup--banner");
  expect(await extPage.hasAntilateBanner()).toEqual(true);
});

test("The Antilate banner stays hidden once dismissed", async ({
  page,
  extensionId,
}) => {
  const extPage = await ExtensionPage.from(page, extensionId);
  await page.getByTestId("antilate-banner").waitFor();
  await extPage.dismissAntilateBanner();

  await page.reload();
  await page.getByTestId("unauthorized-warning").waitFor();
  expect(await extPage.hasAntilateBanner()).toEqual(false);
});
