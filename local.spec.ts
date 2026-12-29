import { test, expect } from "@playwright/test";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { once } from "node:events";

test("proprietário local, pesquisa, revisão e cronologia", async ({ page }) => {
  test.setTimeout(60000);
  const root = mkdtempSync(join(tmpdir(), "cronicas-"));
  const port = String(21000 + Math.floor(Math.random() * 15000));
  const url = "http://127.0.0.1:" + port;
  const server = spawn(process.execPath, ["local.mjs"], {
    env: { ...process.env, ARCHIVE_TEST_ROOT: root, LOCAL_PORT: port },
    stdio: ["ignore", "pipe", "inherit"],
  });
  try {
    await Promise.race([
      once(server.stdout, "data"),
      once(server, "exit").then(() => {
        throw Error("Servidor não iniciou");
      }),
    ]);
    expect(
      (
        await page.request.post(url + "/catalog", {
          headers: { Origin: url },
          data: {},
        })
      ).status(),
    ).toBe(403);
    await page.goto(url);
    await page
      .locator("[name=password]")
      .fill(readFileSync(join(root, "acesso.txt"), "utf8").trim());
    await page.getByText("Acessar arquivo").click();
    await expect(page.getByText("99", { exact: true })).toBeVisible();

    await page.getByPlaceholder("Buscar no acervo").fill("Fighting Yank");
    await page.getByText("Fighting Yank", { exact: true }).click();
    await page.getByText("Editar ficha").click();
    await expect(page.getByLabel("Identidade civil")).toHaveValue(
      "Bruce Carter III",
    );
    await page.getByLabel("Identidade civil").fill("Edição de teste");
    await page.getByText("Salvar", { exact: true }).click();
    await page.getByText("Fighting Yank", { exact: true }).click();
    await page.getByText(/Versões da ficha/).click();
    await page.getByText("Revisar restauração da versão 1").click();
    await expect(page.getByLabel("Identidade civil")).toHaveValue(
      "Bruce Carter III",
    );
    await page.getByText("Salvar", { exact: true }).click();
    await expect(page.getByRole("alert")).toContainText("Registros salvos");
    await page.getByText("Cronologia").click();
    await page.locator("header select").selectOption("1937");
    await expect(page.locator(".timeline h2")).toHaveText("1937");
    await expect(
      page.getByText("Slam Bradley · Detective Comics #1"),
    ).toBeVisible();
    await page.getByText("Ver cânone até 1937").click();
    await expect(
      page.getByText("Slam Bradley · Detective Comics #1"),
    ).toHaveCount(0);
    await page.getByText("Modo histórico • 1937").click();
    await page.getByText("Comparador").click();
    await page.getByLabel("Personagem 1").selectOption({ label: "Batman" });
    await page.getByLabel("Personagem 2").selectOption({ label: "Superman" });
    await expect(page.getByText("Bruce Wayne")).toBeVisible();
    await expect(page.getByText("Clark Kent")).toBeVisible();
    await page.getByText("Revisão", { exact: true }).click();
    await page.getByLabel("Selecionar Batman", { exact: true }).check();
    await page.getByLabel("Selecionar Superman", { exact: true }).check();
    await expect(page.getByText("Confirmado (2)")).toBeEnabled();
    {
      page.once("dialog", (d) => d.accept());
      await page.getByText("Pendente (2)").click();
      await expect(
        page.getByLabel("Selecionar Batman", { exact: true }),
      ).toHaveCount(0);
    }
    await page.getByRole("button", { name: "Sair", exact: true }).click();
    await expect(page.getByText("Entrar no acervo")).toBeVisible();
  } finally {
    if (server.exitCode === null && server.signalCode === null) {
      const done = once(server, "exit");
      server.kill();
      await done;
    }
    rmSync(root, { recursive: true, force: true });
  }
});
