import {useState} from "react";
import {arcs,chronology,edition} from "./edicao";
import {normalize} from "./people";

export default function Sagas({open}:{open:(page:number)=>void}){
 const [term,set]=useState("");
 const matches=arcs.map(({year,title})=>{
  const page=chronology.findIndex(list=>list.some(e=>e[0]===year));
  const record=chronology[page]?.find(e=>e[0]===year&&e[1]===title);
  return {title,year,page,text:record?.[2]??""};
 }).filter(a=>normalize([a.title,a.year,a.text].join(" ")).includes(normalize(term.trim())));
 return <section className="directory"><h2>Guia das sagas</h2>
 <p>Os 31 arcos do documento 13 em ordem histórica. A Noite Mais Densa e Brightest Day compõem um só arco. As datas situam acontecimentos na Terra única.</p>
 <label>Buscar por arco, personagem ou ano <input type="search" value={term} onChange={e=>set(e.target.value)}/></label>
 <p role="status">{matches.length} de {arcs.length} arcos</p>
 <div className="grid">{matches.map(({year,title,page,text})=><article key={title}>
 <small>{year}</small><h3>{title}</h3><p>{text}</p>
 <button onClick={()=>open(page)}>Ler {edition[page][0]}</button>
 </article>)}</div></section>
}
