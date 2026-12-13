/* eslint-env browser */
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const url = process.argv[2];
if (!url) throw new Error("Pass the public roadmap URL.");

const browser = await chromium.launch();
try {
  for (const width of [375, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const failed = [];
    page.on("pageerror", (error) => failed.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400)
        failed.push(response.url() + " " + response.status());
    });
    const response = await page.goto(url);
    assert.equal(response?.status(), 200);
    assert.equal(await page.locator(".journey-card").count(), 15);
    assert.equal(await page.locator(".journey-lesson").count(), 160);
    await page.locator("#stage-0 summary").focus();
    await page.keyboard.press("Enter");
    await page.getByText("Phần mềm là gì?", { exact: true }).waitFor();
    await page.getByRole("button", { name: "English" }).click();
    await page.getByText("What is software?", { exact: true }).waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await page.reload();
    await page
      .getByRole("heading", { name: "Business Analyst learning roadmap" })
      .waitFor();
    await page.locator("#stage-14 summary").click();
    await page.locator("#stage-14 .journey-lesson").first().waitFor();
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    assert.deepEqual(failed, []);
    console.log(
      `Passed at ${width}px · 15 stages, 160 lessons, keyboard expansion, language, reload, asset loading`,
    );
    if (process.env.ROADMAP_SCREENSHOT && width === 375) {
      await page.getByRole("button", { name: "Tiếng Việt" }).click();
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: process.env.ROADMAP_SCREENSHOT });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
