/* eslint-env browser */
import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";

const address = process.argv[2];
if (!address)
  throw new Error("Pass the application URL including its trailing slash.");
const base = new URL(address);
const browser = await chromium.launch();
try {
  for (const width of [375, 1280]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (response) => {
      if (response.url().startsWith(base.href) && response.status() >= 400)
        errors.push(response.url() + " " + response.status());
    });

    const start = await page.goto(base.href);
    assert.equal(start.status(), 200);
    await page.getByRole("link", { name: "Lộ trình", exact: true }).click();
    await expect(page.locator(".journey-stage")).toHaveCount(15);
    await page.locator(".journey-card").first().locator("summary").click();
    await page.getByRole("link", { name: /Phần mềm là gì\?/ }).click();
    await expect(page).toHaveURL(/#\/classroom\/it-01$/);
    await expect(
      page.getByRole("heading", { name: "Phần mềm là gì?" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Phần tiếp theo" }).click();
    await expect(
      page.getByRole("heading", { name: "Mục tiêu", exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Switch to English" }).click();
    await expect(
      page.getByRole("heading", { name: "Objectives", exact: true }),
    ).toBeVisible();

    const manifestResponse = await page.request.get(
      new URL("manifest.webmanifest", base).href,
    );
    assert.equal(manifestResponse.status(), 200);
    const manifest = await manifestResponse.json();
    assert.equal(new URL(manifest.scope, base).href, base.href);
    assert.equal(new URL(manifest.start_url, base).href, base.href);
    await page.waitForFunction(async (scope) => {
      const registration = await navigator.serviceWorker.getRegistration();
      return (
        registration?.scope === scope &&
        Boolean(navigator.serviceWorker.controller)
      );
    }, base.href);

    await page.reload();
    await expect(
      page.getByRole("heading", { name: "Objectives", exact: true }),
    ).toBeVisible();
    await context.setOffline(true);
    await page.reload();
    await expect(
      page.getByRole("heading", { name: "Objectives", exact: true }),
    ).toBeVisible();
    await page.goto(new URL("#/classroom/it-02?preview=1", base).href);
    await expect(
      page.getByRole("heading", { name: "Websites and mobile applications" }),
    ).toBeVisible();
    assert.deepEqual(errors, []);
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    console.log(
      `Passed at ${width}px · clickable lesson, remembered section and language, manifest and offline classroom`,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
