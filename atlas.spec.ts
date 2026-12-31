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
 await expect(page.locator(".bookkicker")).toContainText("9/19");
});
