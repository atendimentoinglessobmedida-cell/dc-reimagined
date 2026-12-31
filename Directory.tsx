import {useState} from "react";
import {profiles,biographies,teams,legacies,careerDetails,catalog,historical,chapters,events} from "./atlas";

import {rulings,snapshots,outcomes} from "./continuity";
const groups:Record<string,string[][]>={
 "Continuidade":rulings.map(([name,role,source,text])=>[name,role,text,"Fontes · "+source]),
 "Formações históricas":snapshots.map(([year,name,source,names])=>[name,String(year),names.join(" · "),"Documento "+source]),
 "Destinos":outcomes,
 Personagens:profiles.map(([name,role,year,text])=>[name,role,year,text]),
 "Biografias propostas":biographies.map(([name,role,b,s,e,d,text])=>[name,role,
   "Nascimento "+b+" · Estreia "+s+(e?" · Fim de atuação "+e:"")+(d?" · Morte "+d:""),text]),
 Equipes:teams,
 Legados:legacies,
 Genealogias:[
  ["Mar’i Grayson","Dick Grayson e Estelar","Nightstar · Capítulo 09"],
  ["Olivia Queen","Oliver Queen e Dinah Lance II","Filiação proposta · Canário III"],
  ["Christopher Kent","Família Kent","Acolhimento na infância · Capítulo 09"],
  ["Jonathan Kent","Conner Kent","Paternidade proposta · Capítulo 09"],
  ["Helena Wayne","Bruce Wayne Jr.","Filiação proposta · Capítulo 12"]
 ],
 Uniformes:Object.entries(careerDetails).map(([name,d])=>[name,d.aliases.join(" → "),...d.costumes]),
 "Era pré-heroica":historical.flatMap(([era,,,,people])=>people.map(([year,name,text])=>[name,era,String(year),text])),
 ...Object.fromEntries(catalog),
 Cronologia:events.map(([year,name,text])=>[name,year,text])
};
const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f’']/g,"").toLowerCase();
const entries=Object.entries(groups).flatMap(([group,rows])=>rows.map(row=>({group,row,key:normalize(row.join(" "))})))
 .sort((a,b)=>a.row[0].localeCompare(b.row[0],"pt-BR"));
export default function Directory({open}:{open:(n:number)=>void}){
 const [group,choose]=useState("");
 const [query,search]=useState("");
 const term=normalize(query.trim());
 const hits=entries.filter(e=>(!group||e.group===group)&&e.key.includes(term));
 return <section className="directory"><h2>Enciclopédia</h2>
 <p>As formações refletem épocas distintas. A sucessão de um manto não implica parentesco. As referências ao manuscrito incluem versões anteriores.</p>
 <label>Pesquisar <input type="search" value={query} onChange={e=>search(e.target.value)}/></label>
 <label>Categoria <select value={group} onChange={e=>choose(e.target.value)}>
 <option value="">Todas</option>{Object.keys(groups).map(g=><option key={g}>{g}</option>)}</select></label>
 <p role="status">{hits.length} {hits.length===1?"registro":"registros"}</p>
 {term.length>=3&&<div>Ocorrências no livro {chapters.map(([id,text],i)=>normalize(text).includes(term)&&
 <button key={id} onClick={()=>open(i)}>§ {i+1}</button>)}</div>}
 <div className="grid">{hits.map(({group,row:[name,...info]},i)=>
 <article key={i}><small>{group}</small><h3>{name}</h3>{info.map((s,j)=><p key={j}>{s}</p>)}
 {group!=="Cronologia"&&<button onClick={()=>{choose("");search(name)}}>Buscar relações com {name}</button>}</article>)}</div>
 </section>
}
