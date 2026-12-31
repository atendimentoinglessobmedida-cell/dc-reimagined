import { chromium, test, expect } from "@playwright/test";
for (const width of [390, 1440])
  test("acesso e manifesto " + width, async () => {
    const ctx = await chromium.launchPersistentContext("", {
      executablePath: process.env.CHROMIUM_PATH,
      args: ["--no-sandbox"],
    });
    const page = await ctx.newPage();
    await page.setViewportSize({ width, height: 900 });
    await page.goto(process.env.TEST_URL || "http://127.0.0.1:4173");
    await expect(page.getByText("Entrar no acervo")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.locator("[name=email]").fill("teste@example.invalid");
    await page.locator("[name=password]").fill("teste");
    await page.getByText("Acessar arquivo").click();
    await expect(page.getByRole("alert")).toContainText(/indisponível|negado/);
    await expect(page.getByText("Enciclopédia")).toHaveCount(0);
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    const c = await page.context().newCDPSession(page);
    await c.send("Page.enable");
    expect(
      (await c.send("Page.getInstallabilityErrors")).installabilityErrors,
    ).toEqual([]);
    await page.screenshot({ path: "test-results/login" + width + ".png" });
    await ctx.close();
  });
