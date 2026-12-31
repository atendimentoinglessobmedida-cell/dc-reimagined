import {RecordButton} from "./Wiki";
import {selection,proposals2023} from "./selection";
import {edition} from "./edicao";
import Suit from "./Suit";
import {people,families,uniforms,normalize,related} from "./people";
import {useState} from "react";
import {biographies,teams,legacies,catalog,historical,chapters,events} from "./atlas";

import {rulings,snapshots,outcomes,archives} from "./continuity";
const groups:Record<string,string[][]>={
 "Continuidade":rulings.map(([name,role,source,text])=>[name,role,text,"Fontes · "+source]),
 "Formações históricas":snapshots.map(([year,name,source,names])=>[name,String(year),names.join(" · "),"Documento "+source]),
 "Equipes e missões":archives.map(([year,title,text,members])=>[title,String(year),text,members]),
 "Destinos":outcomes,
 "Propostas de adaptação":selection,
 "Batalha de 2023":proposals2023.map(name=>[name,"Baixa proposta no documento 12. Destino em revisão, sem morte confirmada nesta lista."]),
 Personagens:people,
 "Biografias propostas":biographies.map(([name,role,b,s,e,d,text])=>[name,role,
   "Nascimento "+b+" · Estreia "+s+(e?" · Fim de atuação "+e:"")+(d?" · Morte "+d:""),text]),
 Equipes:teams,
 Legados:legacies,
 Genealogias:families,
 Uniformes:uniforms,
 "Era pré-heroica":historical.flatMap(([era,,,,people])=>people.map(([year,name,text])=>[name,era,String(year),text])),
 ...Object.fromEntries(catalog),
 Cronologia:events.map(([year,name,text])=>[name,year,text])
};
const entries=Object.entries(groups).flatMap(([group,rows])=>rows.map(row=>({group,row,key:normalize(row.join(" "))})))
 .sort((a,b)=>a.row[0].localeCompare(b.row[0],"pt-BR"));
export default function Directory({open}:{open:(n:number)=>void}){
 const [group,choose]=useState("");
 const [limit,show]=useState(36);
 const [query,search]=useState("");
 const term=normalize(query.trim());
 const hits=entries.filter(e=>(!group||e.group===group)&&e.key.includes(term));
 return <section className="directory"><h2>Enciclopédia</h2>
 <p>As formações refletem épocas distintas. A sucessão de um manto não implica parentesco. As referências ao manuscrito incluem versões anteriores.</p>
 <label>Pesquisar <input type="search" value={query} onChange={e=>search(e.target.value)}/></label>
 <label>Categoria <select value={group} onChange={e=>choose(e.target.value)}>
 <option value="">Todas</option>{Object.keys(groups).map(g=><option key={g}>{g}</option>)}</select></label>
 <p role="status">{hits.length} {hits.length===1?"registro":"registros"}</p>
 {term.length>=3&&<div>Ocorrências no livro e nos manuscritos {chapters.map(([id,text],i)=>normalize(text+" "+edition[i].join(" ")).includes(term)&&
 <button key={id} onClick={()=>open(i)}>§ {i+1}</button>)}</div>}
 <div className="grid">{hits.slice(0,limit).map(({group,row:[name,...info]},i)=>
 <article key={i}><small>{group}</small><h3>{name}</h3>{name==="Tim Zanetti"&&["Uniformes","Personagens"].includes(group)&&<Suit/>}{info.map((s,j)=><p key={j}>{s}</p>)}
 {["Personagens","Vilões","Genealogias"].includes(group)&&<RecordButton name={name} open={open}/>}
 {group==="Personagens"&&name!=="Terra"&&<References name={name}/>}
 {group!=="Cronologia"&&<button onClick={()=>{choose("");search(name)}}>Buscar relações com {name}</button>}</article>)}</div>
 {hits.length>limit&&<button onClick={()=>show(limit+36)}>Mostrar mais registros</button>}
 </section>
}
function References({name}:{name:string}){
 const rows=related(name);
 return rows.length?<details><summary>Menções na cronologia ({rows.length})</summary>{rows.map(([y,title,text],i)=><p key={i}><strong>{y} · {title}</strong> {text}</p>)}</details>:null;
}
