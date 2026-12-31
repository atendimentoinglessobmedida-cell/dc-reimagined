import {edition,chronology,arcs} from "./edicao";
import Suit from "./Suit";
export const titleOf=(i:number)=>edition[i][0];
export default function Frontispiece({page}:{page:number}){
 const cosmic=[6,12,14].includes(page);
 return <>
 <h2>{titleOf(page)}</h2>
 <figure className="plate">
 {page===0?<img src={import.meta.env.BASE_URL+"night.svg"} alt="Silhueta heroica sobre a cidade à noite"/>:
 <svg viewBox="0 0 720 180" role="img" aria-label={cosmic?"Órbitas planetárias":"Panorama urbano ao entardecer"}>
 <rect width="720" height="180" fill={cosmic?"#132239":"#355169"}/>
 <circle cx={475-page*9} cy="85" r="68" fill="#eab878"/>
 {Array.from({length:45},(_,i)=><circle key={i} cx={i*97%720} cy={i*i*17%160} r="1" fill="#fff3dc"/>)}
 {cosmic?<g transform="rotate(-12 360 90)">{[1,2,3,4].map(n=><ellipse key={n} cx="360" cy="90" rx={85*n} ry={17*n} stroke="#efe4c6" fill="none"/>)}<circle cx="190" cy="90" r="44" fill="#081324"/></g>:
 [0,1].map(layer=><g key={layer} fill={layer?"#101e30":"#23384b"}>{Array.from({length:30},(_,i)=>{
 const y=42+layer*38+(i*i*17+page*i*7+layer*31)%82;
 return <g key={i} transform={"translate("+i*24+" "+y+")"}><rect width="25" height="150"/><path d="M4 0v-6h14v6M12 0v-17" stroke="currentColor"/><path d="M5 10h3m6 0h3M5 18h3" stroke="#e8b372" strokeWidth="3"/></g>
 })}</g>)}
 </svg>}
 <figcaption>Prancha {page+1} · {page===0?"Acervo local · night.svg":cosmic?"Espaço profundo":"Horizonte urbano"} · Ilustração simbólica</figcaption>
 </figure>
 {edition[page].slice(1).map((p,i)=><p className={i===0?"opening":undefined} key={i}>{p}</p>)}
 {page===9&&<Suit/>}
 {page===18&&<p className="revision">As biografias desta seção são propostas de adaptação.</p>}
 {chronology[page].length>0&&<details key={page}><summary>Ano a ano · {chronology[page].length} acontecimentos</summary>
 {chronology[page].map(([year,title,text],i)=><p key={i}><strong>{year} · {title}</strong> — {text}</p>)}</details>}
 {page===12&&<details><summary>Índice dos {arcs.length} arcos</summary>{arcs.map(a=><p key={a.title}>{a.year} · {a.title}</p>)}</details>}
 </>
}
