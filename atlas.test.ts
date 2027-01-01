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

import {snapshots,outcomes,rulings} from "./continuity";
import {profiles} from "./atlas";
test("formações, teto de titulares e sucessão no setor 2814",()=>{
 for(const [,name,,members] of snapshots){
  expect(new Set(members).size,name).toBe(members.length);
  if(/^(Sociedade|Liga da Justiça)/.test(name)) expect(members.length,name).toBeLessThanOrEqual(12);
 }
 const rosters=snapshots.filter(([y,n])=>y>=2024&&n==="Liga da Justiça").map(s=>s[3]);
 expect(rosters[0].filter(n=>!rosters[1].includes(n))).toEqual(["Jessica Cruz"]);
 expect(rosters[1].filter(n=>!rosters[0].includes(n))).toEqual(["Jo Mullein"]);
});
test("versões superadas e candidaturas",()=>{
 expect(outcomes.length).toBeGreaterThan(30);
 expect(rulings.find(r=>r[0]==="Kara Zor-El")?.[3]).toContain("1925");
 expect(legacies.find(r=>r[0]==="Meia-Noite")?.[1]).toBe("Charles M. McNider → Beth Chapel → Pieter Anton Cross");
 expect(profiles.find(r=>r[0]==="Damian Wayne")?.[2]).toBe("2007");
 expect(events.find(r=>r[1]==="Metal")?.[0]).toBe("2017");
});
import {people,uniforms,families} from "./people";
test("fichas individuais, famílias e trajes",()=>{
 expect(people.every(row=>row.length>1)).toBe(true);
 const ids=people.map(r=>r[0]);
 expect(new Set(ids).size).toBe(ids.length);
 expect(ids).not.toContain("vaga");
 expect(ids).toContain("Kara Kent");
 expect(ids).toContain("Kara Zor-El");
 for(const [name] of biographies)expect(ids).toContain(name);
 for(const [name] of families)expect(ids).toContain(name);
 for(const [name] of uniforms)expect(ids).toContain(name);
});
test("Tim Zanetti é o terceiro Capitão Átomo, distinto de Ryan Choi",()=>{
 expect(legacies.find(r=>r[0]==="Capitão Átomo")?.[1]).toContain("Tim Zanetti");
 expect(chapters[11][1]).not.toContain("identidade pendente");
 expect(people.filter(r=>r[0]==="Tim Zanetti")).toHaveLength(1);
 expect(people.find(r=>r[0]==="Tim Zanetti")?.join(" ")).toContain("Breach");
 expect(people.find(r=>r[0]==="Ryan Choi")?.join(" ")).not.toContain("Capitão Átomo");
 for(const year of ["2015","2021","2022"])expect(events.some(([y,,text])=>y===year&&text.includes("Tim Zanetti"))).toBe(true);
});
import {arcs,chronology,edition} from "./edicao";
test("cobertura integral dos documentos, eventos e sagas",()=>{
 expect(edition.length).toBe(chapters.length);
 expect(chronology.flat().length).toBe(events.length);
 expect(arcs).toHaveLength(31);
 const missing=arcs.filter(a=>!events.some(e=>e[0]===a.year&&e[1]===a.title));
 expect(missing).toEqual([]);
 expect(edition.flat().join(" ")).not.toMatch(/Jason retorna|Caçador de Marte|Doutor Meia-Noite|Doutor Destino/);
});

import {selection,proposals2023} from "./selection";
test("catálogo dos documentos 12 e 14",()=>{
 expect(selection.length).toBeGreaterThanOrEqual(164);
 expect(selection.every(row=>row.every(x=>x.trim().length>0))).toBe(true);
 expect(selection.filter(r=>r[1]==="Reino do Amanhã")).toHaveLength(24);
 for(const n of ["Buddha","Harlequin","Sunburst japonês","Sunburst (WildStorm)","Kid Terror","Minute-Man","Galatea","Frostbite","Son of Vulcan"])expect(selection.map(r=>r[0])).toContain(n);
 expect(proposals2023).not.toContain("Apollo");
});
test("sucessões biográficas sem sobreposição de anos completos",()=>{
 const last=new Map<string,number>();
 for(const [,role,,start,end] of biographies){
  const key=role.replace(/ [IVX]+$/,"");
  expect(start,role).toBeGreaterThanOrEqual(last.get(key)??0);
  last.set(key,end??Infinity);
 }
});
import {villains,villainRows,byTitle} from "./villains";
test("fichas de antagonistas e vínculos com acontecimentos",()=>{
 expect(Object.keys(villains).sort()).toEqual(villainRows.map(r=>r[0]).sort());
 for(const [name,bio] of Object.entries(villains)){
  expect(bio.story.length,name).toBeGreaterThan(110);
  for(const title of bio.appearances)expect(byTitle.has(title),name+" · "+title).toBe(true);
 }
 expect(villains.Terra.appearances).toEqual(["Contrato de Judas"]);
});
import {houses} from "./households";
test("todos os vínculos têm família e fichas nas duas pontas",()=>{
 expect(houses.flatMap(h=>h.keys).sort()).toEqual(families.map(f=>f[0]).sort());
 const names=new Set(people.map(row=>row[0]));
 for(const [name,related] of families)for(const member of [name,...related.split(" e ")])expect(names.has(member),member).toBe(true);
 expect(families.find(r=>r[0]==="Christopher Kent")?.[2]).toMatch(/Acolhimento/);
});
import {histories,proposedNames} from "./histories";
test("histórias com registros individuais, eventos e referências válidos",()=>{
 const names=new Set(people.map(r=>r[0]));
 expect(Object.keys(histories).length).toBeGreaterThanOrEqual(63);
 expect(proposedNames.size).toBe(30);
 const missing=new Set<string>();
 for(const [name,bio] of Object.entries({...histories,...villains})){
  if(!names.has(name))missing.add(name);
  for(const n of bio.connections)if(!names.has(n))missing.add(n);
  for(const title of bio.appearances)expect(byTitle.has(title),name+" · "+title).toBe(true);
 }
 expect([...missing]).toEqual([]);
});
test("três titulares de Meia-Noite, separados de Midnight",()=>{
 const names=["Charles M. McNider","Beth Chapel","Pieter Anton Cross"];
 expect(legacies.find(r=>r[0]==="Meia-Noite")?.[1].split(" → ")).toEqual(names);
 expect(people.filter(r=>r.includes("Legado · Meia-Noite")).map(r=>r[0]).sort()).toEqual([...names].sort());
 expect(chapters.flat().join(" ")).not.toMatch(/Meia-Noite IV|Victoria candidata|Doutora? Meia-Noite/);
 expect(events.find(r=>r[1]==="Invasão")?.[2]).toContain("Beth Chapel");
 expect(events.find(r=>r[1]==="Perdas")?.[2]).toContain("Pieter Anton Cross");
});
test("separa Rex Stewart de Rex Tyler e consolida os nomes de campo",()=>{
 expect(people.find(r=>r[0]==="Rex Tyler")?.join(" ")).not.toContain("Adaptações da animação");
 expect(people.find(r=>r[0]==="Warhawk")?.join(" ")).toContain("Rex Stewart");
 expect(people.find(r=>r[0]==="Marc Slayton")?.join(" ")).toContain("Backlash");
 expect(people.find(r=>r[0]==="Arthur Curry")?.join(" ")).toContain("Liga da Justiça · 1960");
 expect(chapters[7][1]).not.toContain("Jason retorna Capuz Vermelho");
 expect(chapters[10][1]).not.toContain("Troia permanece Mulher-Maravilha e líder");
});
test("eventos de WildStorm e Gotham não reabrem destinos",()=>{
 expect(histories["Jenny Sparks"].story).toContain("2000");
 expect(histories["Jenny Quantum"].story).toContain("2000");
 expect(histories.Apollo.story).toContain("confirma a morte");
 expect(histories["Capuz Vermelho"].story).toContain("Jason Todd morreu em 1989");
 expect(histories["Cassandra Cain"].story).toContain("Órfã");
});
test("passagem de ontem para os Titãs e revisão dos destinos",()=>{
 expect(histories.Warhawk.story).toContain("Rex Stewart");
 expect(histories["Sargento Aço"].story).toContain("1985");
 expect(histories.Vixen.story).toContain("2024");
 expect(histories["Natasha Irons"].story).toContain("depende");
 expect(people.find(r=>r[0]==="Constance")).toContain("Raposa Escarlate II");
});
import {sketches} from "./sketches";
test("cobertura individual e isolamento das propostas",()=>{
 const names=people.map(([name])=>name);
 expect(names.filter(name=>!histories[name]&&!villains[name])).toEqual([]);
 expect(Object.keys(histories).filter(name=>villains[name])).toEqual([]);
 expect(Object.keys(sketches)).toHaveLength(115);
 const timeline=events.flat().join(" ");
 for(const [name,s] of Object.entries(sketches)){
  expect(s.appearances,name).toHaveLength(0);
  expect(timeline).not.toContain(s.story);
  expect(s.theme).toContain("proposta");
 }
 console.log("Pessoas",names.length,"Histórias",Object.keys(histories).length,"Sinopses",Object.keys(sketches).length);
});
