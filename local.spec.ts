import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
test("proprietário local, pesquisa, revisão e cronologia", async ({ page }) => {
  const url = process.env.LOCAL_URL || "http://127.0.0.1:4188";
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
    .fill(readFileSync(process.env.TEST_SECRET_FILE || "private/acesso.txt", "utf8").trim());
  await page.getByText("Acessar arquivo").click();
  await expect(page.getByText("91", { exact: true })).toBeVisible();
  await page.screenshot({ path: "/tmp/painel.png" });
  await page.getByPlaceholder("Buscar no acervo").fill("Fighting Yank");
  await page.getByText("Fighting Yank", { exact: true }).click();
  await page.getByText("Editar ficha").click();
  await expect(page.getByLabel("Identidade civil")).toHaveValue(
    "Bruce Carter III",
  );
  await page.getByText("Salvar", { exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Registros salvos");
  await page.getByText("Cronologia").click();
  await page.locator("header select").selectOption("1937");
  await expect(page.locator(".timeline h2")).toHaveText("1937");
  await expect(page.getByText("Slam Bradley · Detective Comics #1")).toBeVisible()
  await page.getByText("Ver cânone até 1937").click()
  await expect(page.getByText("Slam Bradley · Detective Comics #1")).toHaveCount(0)
  await page.getByText("Modo histórico • 1937").click()
  await page.getByText("Comparador").click()
  await page.getByLabel("Personagem 1").selectOption({label:"Batman"})
  await page.getByLabel("Personagem 2").selectOption({label:"Superman"})
  await expect(page.getByText("Bruce Wayne")).toBeVisible()
  await expect(page.getByText("Clark Kent")).toBeVisible()
  await page.getByText("Revisão",{exact:true}).click()
  await page.getByLabel("Selecionar Batman",{exact:true}).check()
  await page.getByLabel("Selecionar Superman",{exact:true}).check()
  await expect(page.getByText("Confirmado (2)")).toBeEnabled()
  if(process.env.ISOLATED==="yes"&&url==="http://127.0.0.1:4191"){
    page.once("dialog",d=>d.accept())
    await page.getByText("Pendente (2)").click()
    await expect(page.getByLabel("Selecionar Batman",{exact:true})).toHaveCount(0)
  }
  await page.getByRole("button",{name:"Sair",exact:true}).click();
  await expect(page.getByText("Entrar no acervo")).toBeVisible();
});
