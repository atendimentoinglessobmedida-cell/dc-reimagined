import {useRef,useState,useEffect} from "react";
import {byTitle,villains,villainRows} from "./villains";
import {people,normalize,families,uniforms} from "./people";
import {chronology,edition} from "./edicao";
import Suit from "./Suit";
import "./wiki.css";

const peopleByName=new Map(people.map(p=>[p[0],p]));
type Props={open:(n:number)=>void};
export function RecordButton({name,open}:{name:string}&Props){
 const dialog=useRef<HTMLDialogElement>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 const [path,go]=useState<string[]>([]);
 const current=path.at(-1)??name;
 const entry=peopleByName.get(current);
 const bio=villains[current];
 const relatives=families.filter(([child,parents])=>child===current||parents.split(" e ").includes(current));
 const suit=uniforms.find(r=>r[0]===current);
 useEffect(()=>{
  if(!path.length)return;
  if(!dialog.current?.open)dialog.current?.showModal();
  heading.current?.focus();
  dialog.current?.scrollTo(0,0);
 },[path]);
 const link=(n:string)=>peopleByName.has(n)||villains[n]?
 <button key={n} onClick={()=>go([...path,n])}>{n}</button>:<span key={n}>{n}</span>;
 return <>
 <button onClick={()=>go([name])}>Abrir ficha de {name}</button>
 {path.length>0&&<dialog ref={dialog} className="dossier" aria-label={"Ficha de "+current} onClose={()=>go([])}>
 <div className="controls">{path.length>1&&<button onClick={()=>go(path.slice(0,-1))}>← Voltar a {path.at(-2)}</button>}
 <button onClick={()=>dialog.current?.close()}>Fechar ficha</button></div>
 <small>DC REIMAGINED · TERRA ÚNICA</small>
 <h2 ref={heading} tabIndex={-1}>{current}</h2>
 {bio&&<><h3>{bio.theme}</h3><p>{bio.story}</p></>}
 {entry&&<details open={!bio}><summary>Identidade e registros</summary>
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
 {!!bio?.connections.length&&<><h3>Ver também</h3><div className="relations">{bio.connections.map(link)}</div></>}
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

