import {selection} from "./selection";
import {profiles,teams,catalog,biographies,legacies,events,careerDetails,historical} from "./atlas";
import {snapshots,rulings,outcomes,archives} from "./continuity";
export const families=[
 ["Talia","Ra’s al Ghul","Pai e filha · Documento 13"],
 ["Kara Zor-El","Clark Kent","Primos · Livro, seção 04"],
 ["Damian Wayne","Bruce Wayne e Talia","Filiação · Documento 08"],
 ["Bruce Wayne Jr.","Bruce Wayne e Selina","Filiação · Documento 08"],
 ["Mar’i Grayson","Dick Grayson e Estelar","Nightstar · Documento 09"],
 ["Olivia Queen","Oliver Queen e Dinah Lance","Filiação proposta · Canário III"],
 ["Christopher Kent","Clark Kent e Lois Lane","Acolhimento na infância · Documento 09"],
 ["Jonathan Kent","Conner Kent","Paternidade proposta · Documento 09"],
 ["Helena Wayne","Bruce Wayne Jr.","Filiação proposta · Documento 12"],
 ["Dinah Lance","Dinah Drake","Mãe e filha · Documento 05"],
 ["Connor Hawke","Oliver Queen","Pai e filho · Documento 08"],
 ["Bart Allen","Don Allen","Pai e filho · Documento 08"],
 ["Anissa Pierce","Jefferson Pierce","Pai e filha · Documento 08"],
 ["Joel Kent","Clark Kent e Lois Lane","Filho · Documento 08"],
 ["Kara Kent","Clark Kent e Lois Lane","Filha · Documento 08"],
 ["Luke O’Brian","Patrick O’Brian","Pai e filho · Documento 09"],
 ["Lian Harper","Roy Harper","Pai e filha · Documento 09"],
 ["Zachary Zatara","Zatanna","Sobrinho · Documento 09"],
 ["Whiz","Mary Bromfield e Freddy Freeman","Filho · Estreia em 2026. Nome civil e nascimento em aberto."],
 ["Max Faraday","Jenny Faraday","Irmãos · Documento 16"]
];
const names:Record<string,string>={
 "Raposa Escarlate II":"Constance","Arthur":"Arthur Curry","Starman III":"David Knight","Questão II":"Renee Montoya","Giovanni":"Giovanni Zatara","Zachary":"Zachary Zatara","Stargirl":"Courtney Whitmore","Homem-Borracha":"Patrick O’Brian","Johnny Quick":"Johnny Chambers","Liberty Belle":"Libby Lawrence","Capitão Cometa":"Captain Comet I","Backlash":"Marc Slayton","Deathblow":"Michael Cray","Speedy":"Roy Harper","Kid Flash":"Wally West","Matthew":"Matthew Tyler","Fate II":"Hector Hall","Pantera II":"Yolanda","Raio Negro":"Jefferson Pierce","Caçadora":"Helena Bertinelli",
 "Rising Sun":"Sol Nascente","August General in Iron":"General de Ferro","Thunderlord":"Senhor do Trovão","Owlwoman":"Mulher-Coruja","Little Mermaid":"Pequena Sereia","Doll Man":"Darrell Dane","Human Bomb":"Roy Lincoln","Human Bomb II":"Andy Franklin","Lady Fantasma II":"Dee Tyler","Starman IV":"Jack Knight","Nightshade":"Sombra da Noite","Breach":"Tim Zanetti","Rex Stewart":"Warhawk","Static":"Super Choque","Americommando":"Tex Thomson","Firebrand":"Rod Reilly","Ray I":"Langford Terrill",
 "Capitão Átomo III":"Tim Zanetti","Lady Fantasma":"Sandra Knight","Bomba Humana":"Roy Lincoln","Homem-Boneco":"Darrell Dane","Musketeer":"André Chavard","Legionary":"Giovanni Rossi","Ranger":"William Taylor","Ray":"Langford Terrill","Air Wave":"Larry Jordan","Firebrand II":"Danette Reilly","Capitão Átomo":"Nathaniel Adam","Superboy":"Conner Kent","Bruce":"Bruce Wayne","Bruce Jr.":"Bruce Wayne Jr.","Azrael":"Jean-Paul Valley",Damian:"Damian Wayne",Dick:"Dick Grayson",Jason:"Jason Todd",Tim:"Tim Drake",Stephanie:"Stephanie Brown",Carrie:"Carrie Kelley",Barbara:"Barbara Gordon",
 "Kal-El":"Clark Kent",Conner:"Conner Kent",Christopher:"Christopher Kent",Jay:"Jay Garrick",Barry:"Barry Allen",Wally:"Wally West",Bart:"Bart Allen",Alan:"Alan Scott",Hal:"Hal Jordan",John:"John Stewart",Kyle:"Kyle Rayner",Jessica:"Jessica Cruz",
 Charles:"Charles M. McNider",Beth:"Beth Chapel",Pieter:"Pieter Anton Cross",Mikaal:"Mikaal Tomas",David:"David Knight",Jack:"Jack Knight",Will:"Will Payton",Thom:"Thom Kallor",Billy:"Billy Batson",Freddy:"Freddy Freeman",Carter:"Carter Hall",Katar:"Katar Hol",Dan:"Dan Garret",Jaime:"Jaime Reyes",Rex:"Rex Tyler",Rick:"Rick Tyler",Oliver:"Oliver Queen","Dinah I":"Dinah Drake","Dinah II":"Dinah Lance",Olivia:"Olivia Queen",Renee:"Renee Montoya",Nightstar:"Mar’i Grayson","Oráculo II":"Tim Drake","Lady Marte":"M'gann",Superman:"Clark Kent",Marciano:"J’onn J’onzz",Shiera:"Shiera Hall",Pantera:"Ted Grant",Flash:"Jay Garrick","Canário Negro":"Dinah Drake","Átomo I":"Al Pratt",Fate:"Kent Nelson","Mulher-Gavião":"Shiera Hall","Gavião Negro":"Carter Hall","Besouro II":"Ted Kord",Questão:"Vic Sage",Oráculo:"Barbara Gordon","Batwoman II":"Kate Kane","Batwing II":"Luke Fox","Órfã":"Cassandra Cain","Dinah Lance II":"Dinah Lance","Terry":"Terry McGinnis","Max":"Max Gibson","Black Condor I":"Richard Grey Jr.","Air Wave I":"Larry Jordan","El Gaucho I":"Santiago Vargas","Musketeer I":"André Chavard","Ranger I":"William Taylor","Legionary I":"Giovanni Rossi"
};
const records=new Map<string,Set<string>>();
function add(label:string,...facts:string[]){
 const key=names[label]||label;
 if(!records.has(key)) records.set(key,new Set());
 const row=records.get(key)!;
 if(key!==label)row.add(label);
 for(const f of facts)if(f)row.add(f);
}
for(const [name,kind,note,source] of selection)add(name==="Rex"&&kind==="Adaptações da animação"?"Rex Stewart":name,kind+" · "+source,note);
add("Dan Dyna-Mite","Corporação Infinito · 1946","Morreu em 1951 ao proteger Sandy durante a traição de Tigress. Dan Garret é outra pessoa. · Documento 17");
add("Michael Cray","Deathblow · 1982");
add("Marc Slayton","Backlash · 1982");
add("Jenny Sparks","Entidade elétrica · 1900–2000","Stormwatch Black · 1996");
add("Jenny Quantum","Nascimento em 2000 · Documento 16");
add("Synergy","SkyWatch · 2008","Morte em World’s End · 2010");
add("Adam Strange","Rann · mediação diplomática em 1967");
add("Galatea","Cadmus · 2015","Clone distinto de Kara Zor-El");
add("Tex Thomson","Senhor América → Americommando");
add("Barbara Gordon","Batgirl · 1965–1976","Oráculo a partir de 1976","Aves de Rapina · 1981","Tim Drake assume Oráculo II após a morte de Barbara em 2016.");
add("Bruce Wayne","Batman · 1958–1993","Cofundador externo da Liga em 1960","Idealizador dos Renegados em 1966","Fundador da Corporação Batman após a aposentadoria","O avatar digital preserva conhecimentos após a morte de Bruce.");
add("Jason Todd","Robin II","Morte definitiva em 1989.");
add("Apollo","Morte em 2023 · Documento 16");
add("Cameron Scott","Capitão Átomo II · 2007–2014","Morte em 2014 · Documento 12");
add("Nathaniel Adam","Capitão Átomo I · 1961–2006","Morte na Crise Infinita");
add("Tim Zanetti","Traje integral azul com emblema orbital · 2015–2022");
for(const [year,title,,members] of archives)for(const n of members.split(", "))add(n,title+" · "+year);
for(const [name,role,date,text] of profiles)add(name,role,date,text);
for(const [name,role,birth,start,end,death,text] of biographies)add(name,role,
 "Proposta · Nascimento "+birth+" · Estreia "+start+(end?" · Fim de carreira "+end:"")+(death?" · Morte "+death:""),text);
for(const [name,role,source,text] of rulings)if(name!=="Authority"&&name!=="Starman")add(name,role,text,"Fontes · "+source);
for(const [name,parents,kind] of families){
 add(name,parents+" · "+kind);
 for(const parent of parents.split(" e "))add(parent,"Vínculo com "+name+" · "+kind);
}
for(const [name,year,cause] of outcomes)add(name,"Destino proposto · "+year+" · "+cause);
for(const [year,team,,members] of snapshots)for(const m of members)add(m.split(" (")[0],team+" · "+year);
for(const [team,list] of teams)for(const item of list.split(" · ")){
 const split=item.startsWith("Estelar e Mutano")?["Estelar","Mutano"]:[item.replace(" e agentes internacionais","")];
 for(const n of split)if(n!=="avatar Bruce")add(n.split(" (")[0],team+" · "+(item.includes("proposta")?"transferência proposta":"formação de referência"));
}
for(const [role,line] of legacies){
 if(role==="Lady Marte")continue;
 for(const part of line.split("; ")[0].split(" → ")){
  let name=part.split(" (")[0];
  if(name==="vaga"||/^I+$/.test(name))continue;
  if(name==="Ted")name=role==="Starman"?"Ted Knight":role==="Pantera"?"Ted Grant":"Ted Kord";
  
  if(name==="Eric/Linda Strauss")name="Eric Strauss/Linda Strauss";
  for(const person of name.split("/"))add(person,"Legado · "+role+(part.includes(" (")?" · "+part.slice(part.indexOf("(")+1,-1):""));
 }
}
for(const [group,rows] of catalog)if(group==="Vilões")for(const [name,origin,text] of rows)add(name,origin,text);
for(const [era,,,,rows] of historical)for(const [year,name,text] of rows)add(name,era+" · "+year,text);
for(const [name,d] of Object.entries(careerDetails))add(name,...d.aliases,...d.groups);
export const people=Array.from(records,([name,data])=>[name,...data]);
export const uniforms=[
 ...Object.entries(careerDetails).map(([name,d])=>[name,d.aliases.join(" → "),...d.costumes]),
 ...biographies.map(([name,mantle,,start,end])=>[name,mantle,"Período proposto · "+start+"–"+(end??"em atividade"),"Sem descrição visual no documento 19."]),
 ["Kara Zor-El","Supergirl → Power Woman","Referência de maturidade · Power Girl. A mesma kryptoniana nas duas fases."],
 ["Diana","Mulher-Maravilha → Rainha das Amazonas","Em Reino do Amanhã retorna na condição de rainha. A insígnia de Mulher-Maravilha pertence a Troia."],
 ["Arthur Curry","Aquaman → Rei Arthur","A partir de 1998, a referência é régia. Garth assume a identidade heroica."],
 ["Tim Drake","Robin III → Asa Noturna II → Oráculo II","Em 2016 deixa a atividade como Asa Noturna."],
 ["Stephanie Brown","Spoiler → Robin IV → Batgirl II","Transição concluída em 2005. Cassandra usa Órfã."],
 ["Dick Grayson","Robin → Asa Noturna → Robin Vermelho","A fase independente de Asa Noturna começa em 1970."],
 ["Freddy Freeman","Kid Shazam → Shazam II","Assume em 2024, depois que Billy se torna mago."],
 ["Mary Bromfield","Lady Shazam","Nome preservado na continuidade da família Shazam."]
];
export const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f’']/g,"").toLowerCase();
export function related(name:string){
 const needle=normalize(name);
 return events.filter(e=>normalize(e.slice(1).join(" ")).includes(needle));
}
