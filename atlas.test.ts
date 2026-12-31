import {chapters,biographies,events,legacies,teams} from "./atlas";
import {test,expect} from "vitest";

test("manuscritos numerados sem lacunas",()=>{
 expect(chapters.length).toBeGreaterThanOrEqual(19);
 chapters.forEach(([id,text],i)=>{
  expect(Number(id.split("-")[0])).toBe(i+1);
  expect(text.trim().length).toBeGreaterThan(50);
 });
});
test("datas das fichas respeitam a ordem da vida e carreira",()=>{
 for(const [name,,birth,start,end,death] of biographies){
  const years=[birth,start,end,death].filter(v=>v!=null);
  expect(years,name).toEqual([...years].sort((a,b)=>a-b));
 }
});
test("sucessões após Reino do Amanhã",()=>{
 expect(events.find(([year,title])=>year==="2023"&&title==="Reino do Amanhã")?.[2]).toContain("Troia e Deus Gavião morrem");
 expect(legacies.find(([name])=>name==="Mulher-Maravilha")?.[1]).toMatch(/Troia → Núbia$/);
 expect(teams.find(([name])=>name==="Liga da Justiça")?.[1]).toContain("Jo Mullein");
 expect(chapters[16][1]).toContain("Jo sucede");
});
