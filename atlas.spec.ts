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
