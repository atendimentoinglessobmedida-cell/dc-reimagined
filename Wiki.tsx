import {sketches} from "./sketches";
import {histories,proposedNames} from "./histories";
import {houses} from "./households";
import {useRef,useState,useEffect} from "react";
import {byTitle,villains,villainRows} from "./villains";
import {people,normalize,families,uniforms} from "./people";
import {chronology,edition} from "./edicao";
import Suit from "./Suit";
import "./wiki.css";

const peopleByName=new Map(people.map(p=>[p[0],p]));
type Props={open:(n:number)=>void};
export function RecordButton({name,open,compact=false}:{name:string;compact?:boolean}&Props){
 const dialog=useRef<HTMLDialogElement>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 const [path,go]=useState<string[]>([]);
 const current=path.at(-1)??name;
 const entry=peopleByName.get(current);
 const bio=villains[current]??histories[current];
 const relatives=families.filter(([child,parents])=>child===current||parents.split(" e ").includes(current));
 const suit=uniforms.find(r=>r[0]===current);
 useEffect(()=>{
  if(!path.length)return;
  if(!dialog.current?.open)dialog.current?.showModal();
  heading.current?.focus();
  dialog.current?.scrollTo(0,0);
 },[path]);
 const link=(n:string)=>peopleByName.has(n)||villains[n]||histories[n]?
 <button key={n} onClick={()=>go([...path,n])}>{n}</button>:<span key={n}>{n}</span>;
 return <>
 <button onClick={()=>go([name])} aria-label={"Abrir ficha de "+name}>{compact?name:"Abrir ficha de "+name}</button>
 {path.length>0&&<dialog ref={dialog} className="dossier" aria-label={"Ficha de "+current} onClose={()=>go([])}>
 <div className="controls">{path.length>1&&<button onClick={()=>go(path.slice(0,-1))}>← Voltar a {path.at(-2)}</button>}
 <button onClick={()=>dialog.current?.close()}>Fechar ficha</button></div>
 <small>DC REIMAGINED · TERRA ÚNICA</small>
 <h2 ref={heading} tabIndex={-1}>{current}</h2>
 {sketches[current]&&<p className="draft-notice">Proposta de enredo · Fora da cronologia aprovada. Consulte os registros abaixo para os dados de origem.</p>}
 {bio&&<><h3>{bio.theme}</h3><p>{bio.story}</p></>}
 {entry&&<details key={current} open={!bio}><summary>Identidade e registros</summary>
 <ul>{entry.slice(1).map(line=><li key={line}>{line}</li>)}</ul></details>}
 {relatives.length>0&&<><h3>Família</h3>{relatives.map(([child,parents,kind])=>
 <div className="relations" key={child}>{child===current?parents.split(" e ").map(link):link(child)}<small>{kind}</small></div>)}</>}
 {suit&&<><h3>Uniformes e identidades</h3>{suit.slice(1).map((s,i)=><p key={i}>{s}</p>)}{current==="Tim Zanetti"&&<Suit/>}</>}
 {!!bio?.appearances.length&&<><h3>Acontecimentos e consequências</h3>
 {bio.appearances.map(title=>{
 const event=byTitle.get(title);
 if(!event)return null;
 const index=chronology.findIndex(rows=>rows.includes(event));
 return <details key={title}><summary>{event[0]} · {title}</summary><p>{event[2]}</p>
 {index>=0&&<button onClick={()=>{dialog.current?.close();open(index)}}>Ler {edition[index][0]}</button>}</details>
 })}</>}
 {!!bio?.connections.length&&<><h3>{proposedNames.has(current)?"Outros titulares":"Ver também"}</h3><div className="relations">{bio.connections.filter(n=>!relatives.some(([child,parents])=>child===n||parents.split(" e ").includes(n))).map(link)}</div></>}
 </dialog>}
 </>;
}
export default function VillainIndex({open}:Props){
 const [query,set]=useState("");
 const list=villainRows.filter(([n,...fields])=>{
 const bio=villains[n];
 return normalize([n,...fields,bio.theme,bio.story,...bio.appearances,...bio.connections].join(" ")).includes(normalize(query.trim()));
 }).sort(([a],[b])=>a.localeCompare(b,"pt-BR"));
 return <section className="directory"><h2>Vilões e antagonistas</h2>
 <label>Buscar por nome, conflito ou aliado <input type="search" value={query} onChange={e=>set(e.target.value)}/></label>
 <p role="status">{list.length} de {villainRows.length} fichas</p>
 <div className="grid">{list.map(([n,context,summary])=><article key={n}>
 <small>{context}</small><h3>{n}</h3><p>{summary}</p><RecordButton name={n} open={open}/>
 </article>)}</div></section>
}

export function FamilyIndex({open}:Props){
 const [query,set]=useState("");
 const [only,filter]=useState(false);
 const groups=houses.map(h=>{
  const rows=h.keys.map(key=>families.find(r=>r[0]===key)!)
   .filter(row=>!only||row[2].includes("proposta"));
  return {...h,rows};
 }).filter(h=>h.rows.length&&normalize([h.title,h.subtitle,h.story,...h.rows.flat()].join(" ")).includes(normalize(query.trim())));
 return <section className="directory"><h2>Famílias da Terra única</h2>
 <p>Escolha um nome para acompanhar sua história e consultar os demais vínculos familiares.</p>
 <label>Pesquisar família ou pessoa <input type="search" value={query} onChange={e=>set(e.target.value)}/></label>
 <button aria-pressed={only} onClick={()=>filter(!only)}>Somente filiações propostas</button>
 <p role="status">{groups.length} de {houses.length} famílias</p>
 <div className="family-grid">{groups.map(h=><article key={h.title}>
 <small>{h.subtitle}</small><h3>{h.title}</h3><p>{h.story}</p>
 {h.rows.map(([child,parents,kind])=><div key={child} className="kin">
 <small>{kind}</small>
 <div className="relations"><RecordButton compact name={child} open={open}/>
 <span aria-hidden="true">↔</span>
 {parents.split(" e ").map(n=><RecordButton key={n} compact name={n} open={open}/>)}</div>
 </div>)}
 </article>)}</div>
 </section>
}
export function HistoryIndex({open}:Props){
 const [search,setSearch]=useState("");
 const [mode,setMode]=useState("Todas");
 const [limit,setLimit]=useState(36);
 const list=Object.entries(histories).filter(([name,bio])=>
 (mode==="Todas"||mode===(sketches[name]?"Sinopses":proposedNames.has(name)?"Propostas":"Trajetórias"))&&
 normalize([name,bio.theme,bio.story,...bio.appearances,...bio.connections].join(" ")).includes(normalize(search.trim()))
 ).sort(([a],[b])=>a.localeCompare(b,"pt-BR"));
 return <section className="directory"><h2>Histórias individuais</h2>
 <p>Consulte as trajetórias da Terra única. As propostas biográficas vêm do documento 19. As sinopses são ideias inéditas, separadas da cronologia.</p>
 <label>Buscar pessoa, manto ou evento <input type="search" value={search} onChange={e=>{setSearch(e.target.value);setLimit(36)}}/></label>
 <div className="filters">{["Todas","Trajetórias","Propostas","Sinopses"].map(m=>
 <button key={m} aria-pressed={mode===m} onClick={()=>{setMode(m);setLimit(36)}}>{m}</button>)}</div>
 <p role="status">{list.length} de {Object.keys(histories).length} histórias</p>
 <div className="grid">{list.slice(0,limit).map(([name,bio])=><article key={name}>
 <small>{bio.theme}</small><h3>{name}</h3>
 <p>{proposedNames.has(name)||sketches[name]?bio.story:bio.story.split(/(?<=\.) (?=[A-ZÁÉÍÓÚ])/)[0]}</p>
 <RecordButton name={name} open={open}/>
 </article>)}</div>
 {limit<list.length&&<button onClick={()=>setLimit(limit+36)}>Mostrar mais histórias</button>}</section>
}
