import {test,expect} from "@playwright/test";
for(const width of [320,390,820,1440]){
 test("Atlas offline "+width,async({page,context})=>{
  await page.setViewportSize({width,height:850});
  await page.goto("http://127.0.0.1:4288/dc-reimagined/");
  await page.evaluate(async()=>{await navigator.serviceWorker.ready});
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator(".paper")).toBeVisible();
  await page.getByRole("button",{name:/Próximo/}).click();
  await expect(page.locator(".paper")).toBeFocused();
  for(const b of await page.locator(".atlas nav button").all()){
    await b.click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),await b.innerText()).toBe(width);
  }
 });
}
test("genealogia, busca e retorno ao livro", async({page})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Enciclopédia",exact:true}).click();
 await page.getByLabel("Categoria").selectOption("Genealogias");
 await page.getByRole("searchbox").fill("mari grayson");
 await expect(page.getByRole("status")).toHaveText("1 registro");
 await page.getByRole("button",{name:"§ 9",exact:true}).click();
 await expect(page.locator(".bookkicker")).toContainText("9/");
});
test("todas as pranchas e fontes offline",async({page,context})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});
 await context.setOffline(true);
 await page.reload();
 expect(await page.locator(".plate img").evaluate((el:HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0);
 for(const button of await page.locator(".book aside button").all()){
  await button.click();
  await expect(page.locator(".plate")).toBeVisible();
  await expect(page.locator(".opening")).not.toBeEmpty();
  await expect(page.locator(".paper h2").first()).not.toBeEmpty();
 }
});
test("índice de missões e identidade civil",async({page})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Enciclopédia",exact:true}).click();
 await page.getByLabel("Categoria").selectOption("Personagens");
 await page.getByRole("searchbox").fill("Vincent Velcoro");
 await expect(page.locator(".directory article")).toContainText("Comando das Criaturas");
 await page.getByRole("searchbox").fill("Kara Zor-El");
 await expect(page.getByRole("heading",{name:"Kara Zor-El"})).toBeVisible();
});
test("uniforme de Tim Zanetti acessível sem conexão",async({page,context})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});
 await context.setOffline(true);
 await page.reload();
 await page.getByRole("button",{name:"Enciclopédia",exact:true}).click();
 await page.getByLabel("Categoria").selectOption("Personagens");
 await page.getByRole("searchbox").fill("Breach");
 const image=page.getByAltText(/Tim Zanetti em uniforme/);
 await expect(image).toBeVisible();
 await expect.poll(()=>image.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
});
test("sagas, leitura revisada e consulta ao arquivo",async({page})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Sagas",exact:true}).click();
 await page.getByRole("searchbox").fill("Metal");
 await page.getByRole("button",{name:/Ler O preço/}).first().click();
 await expect(page.locator(".paper")).toContainText("Tim Zanetti");
 await expect(page.locator("details.source")).not.toHaveAttribute("open","");
 await page.locator("details.source summary").click();
 await expect(page.locator("details.source .revision")).toBeVisible();
});
test("catálogos de adaptação e baixas sem confirmação",async({page})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Enciclopédia",exact:true}).click();
 await page.getByLabel("Categoria").selectOption("Propostas de adaptação");
 await page.getByRole("searchbox").fill("Reino do Amanhã");
 await expect(page.getByRole("status")).toHaveText("24 registros");
 await page.getByLabel("Categoria").selectOption("Batalha de 2023");
 await page.getByRole("searchbox").fill("Dick Grayson");
 await expect(page.locator(".directory article")).toContainText("sem morte confirmada");
});
test("antagonistas, vínculos e retorno por teclado",async({page})=>{
 await page.setViewportSize({width:320,height:720});
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Vilões",exact:true}).click();
 await page.getByRole("searchbox").fill("David Reid");
 const trigger=page.getByRole("button",{name:"Abrir ficha de Magog"});
 await trigger.click();
 const modal=page.getByRole("dialog");
 await modal.getByRole("button",{name:"Tim Zanetti"}).click();
 await expect(modal.getByRole("heading",{name:"Tim Zanetti"})).toBeFocused();
 expect(await modal.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
 await modal.getByText("Voltar a Magog").click();
 await page.keyboard.press("Escape");
 await expect(trigger).toBeFocused();
 await trigger.click();
 await modal.getByText("2022 · Kansas").click();
 await modal.getByRole("button",{name:/Ler O preço/}).click();
 await expect(page.locator(".paper")).toBeFocused();
});
test("famílias, parentesco em dois sentidos e propostas",async({page})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Famílias",exact:true}).click();
 await page.getByRole("searchbox").fill("Damian");
 await page.getByRole("button",{name:"Abrir ficha de Damian Wayne"}).click();
 const d=page.getByRole("dialog");
 await d.getByRole("button",{name:"Talia",exact:true}).first().click();
 await d.getByRole("button",{name:"Ra’s al Ghul",exact:true}).first().click();
 await expect(d.getByRole("heading",{name:"Ra’s al Ghul",exact:true})).toBeVisible();
 await page.keyboard.press("Escape");
 await page.getByRole("searchbox").fill("");
 await page.getByRole("button",{name:"Somente filiações propostas"}).click();
 await expect(page.locator(".kin")).toHaveCount(3);
});
test("histórias individuais, propostas e acesso offline ao livro",async({page,context})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});
 await context.setOffline(true);
 await page.reload();
 await page.getByRole("button",{name:"Histórias individuais"}).click();
 await page.getByRole("button",{name:"Propostas",exact:true}).click();
 await expect(page.getByRole("status")).toHaveText(/^30 de [0-9]+ histórias$/);
 await page.getByRole("searchbox").fill("Richard Grey");
 await page.getByRole("button",{name:/Abrir ficha de Richard Grey/}).click();
 const modal=page.getByRole("dialog");
 await modal.getByRole("button",{name:"Ryan Kendall"}).click();
 await expect(modal.getByText("Condor Negro II · Biografia proposta")).toBeVisible();
 await page.keyboard.press("Escape");
 await page.getByRole("button",{name:"Trajetórias"}).click();
 await page.getByRole("searchbox").fill("Breach");
 await page.getByRole("button",{name:"Abrir ficha de Tim Zanetti"}).click();
 await modal.getByText("2022 · Kansas").click();
 await modal.getByRole("button",{name:/Ler O preço/}).click();
 await expect(page.locator(".bookkicker")).toContainText("10/19");
});
test("sucessão de Meia-Noite e navegação entre titulares",async({page})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Histórias individuais"}).click();
 await page.getByRole("searchbox").fill("Meia-Noite");
 await page.getByRole("button",{name:"Abrir ficha de Beth Chapel"}).click();
 const dialog=page.getByRole("dialog");
 await dialog.getByRole("button",{name:"Pieter Anton Cross",exact:true}).click();
 await expect(dialog).toContainText("2020");
 await dialog.getByRole("button",{name:"Charles M. McNider",exact:true}).click();
 await expect(dialog).toContainText("1943");
});
test("perfis de WildStorm e passagem do século",async({page})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Histórias individuais"}).click();
 await page.getByRole("searchbox").fill("Jenny Sparks");
 await page.getByRole("button",{name:"Abrir ficha de Jenny Sparks"}).click();
 const modal=page.getByRole("dialog");
 await modal.getByRole("button",{name:"Jenny Quantum",exact:true}).click();
 await expect(modal).toContainText("2000");
});
test("sinopses identificadas e isoladas da cronologia",async({page})=>{
 await page.goto("http://127.0.0.1:4288/dc-reimagined/");
 await page.getByRole("button",{name:"Histórias individuais"}).click();
 await page.getByRole("button",{name:"Sinopses",exact:true}).click();
 await page.getByRole("button",{name:"Mostrar mais histórias"}).click();
 await page.getByRole("searchbox").fill("Yara Flor");
 await page.getByRole("button",{name:"Abrir ficha de Yara Flor"}).click();
 const d=page.getByRole("dialog");
 await expect(d).toContainText("Fora da cronologia aprovada");
 await expect(d.getByText("Acontecimentos e consequências")).toHaveCount(0);
});
