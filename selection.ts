import {chapters} from "./atlas";

// Registros do catálogo de adaptação. O ano não confirma uma estreia.
export const selection:string[][]=[];
function include(source:string,group:string,list:string,detail:string){
 for(const name of list.split(", "))selection.push([name,group,detail,"Documento "+source]);
}
const twelve=chapters[11][1];
const fourteen=chapters[13][1];
function between(text:string,a:string,b:string){
 const start=text.indexOf(a);
 const end=text.indexOf(b,start+a.length);
 if(start<0||end<0)return "";
 return text.slice(start+a.length,end);
}
const cast=between(twelve,"Elenco Kingdom Come a integrar: ",". Legados Zatara");
for(const [,names,year] of cast.matchAll(/(?:^|, )([^()]+?) \((\d{4})\)/g)){
 include("12","Reino do Amanhã",names,"Introdução proposta para "+year+".");
}
include("12","Legados em estudo",between(twelve,". Legados Zatara ",". Adaptar sem").replace(/^II, /,"Zatara II, "),"Verificar o titular na data da história. Ainda sem nova atribuição de manto.");
include("12","Corporação Infinito",between(twelve,". Adaptar Kid "," à Corporação Infinito").replace(/^Terror/,"Kid Terror"),"Ingresso proposto para a formação juvenil.");
include("14","Era de Ouro",between(fourteen,"Integrar Minute-"," e parceiros juvenis").replace(/^Man,/,"Minute-Man,"),"Integração por missão ou carreira individual.");
include("14","Heróis internacionais",between(fourteen,"Internacionais: ",". Preservar mortes"),"Seleção internacional. Conferir a época de atuação antes de incluir em equipes.");
include("14","Adaptações da animação",between(fourteen,"Animados: "," já previstos").replace("; ",", ").replace(" e Galatea",", Galatea"),"Adaptação à Terra única.");
include("14","WildStorm",between(fourteen,"WildStorm: Union","; Carrier").replace(/^, /,"Union, ").replace("Sunburst (nome distinto do japonês)","Sunburst (WildStorm)"),"O cadastro não implica filiação à Authority.");
include("14","Editoras incorporadas e Project Superpowers",between(fourteen,"inclusive Son of Vulcan"," e parceiros. Legados").replace(/^, /,"Son of Vulcan, "),"Identidade em estudo no acervo histórico.");
export const proposals2023=["Dick Grayson",...between(twelve,"Outras mortes propostas ",". Não duplicar").split(", ")].filter(n=>n!=="Apollo");

