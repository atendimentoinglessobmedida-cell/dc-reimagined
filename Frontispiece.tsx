import {chapters} from "./atlas";
const openings=[
 "Em 1914, a guerra na Europa atraiu o olhar de Hipólita. Nas duas décadas seguintes, jornais, testemunhas e governos teriam de aprender a reconhecer uma nova espécie de combatente.",
 "Quando a guerra voltou à Europa, os heróis já tinham nomes públicos. O conflito os obrigou a decidir a quem obedecer e a quem proteger.",
 "Terminada a guerra, as alianças que ela tornara possíveis começaram a ceder. Uma geração que aprendera a lutar em conjunto enfrentou a dispersão, a aposentadoria e a perda.",
 "Os primeiros registros discordam sobre estreias e baixas. Esta revisão corrige a sequência dos acontecimentos até 1956.",
 "Em 1960, a Sociedade rompeu com os governos. A mudança de nome para Liga da Justiça marcou uma nova relação entre os heróis e o poder público.",
 "Os primeiros sucessores já conheciam as histórias de seus antecessores. Herdar um nome significava também herdar as expectativas de quem o ouvira pela primeira vez.",
 "Em agosto de 1985, Kara morreu salvando Superman e a população de um planeta. A crise deixou uma ausência permanente na história desta Terra.",
 "Os sobreviventes precisaram reorganizar as equipes. Em 1998, Garth assumiu o nome de Aquaman e Arthur permaneceu no trono.",
 "Acolhido pelos Kent ainda criança, Christopher começou a treinar com Conner em 2013. Onze anos separavam esse aprendizado da sua estreia como Superman III.",
 "A explosão no Kansas precipitou o confronto de 2023. Troia e Deus Gavião morreram. Em 2024, Núbia assumiu o manto de Mulher-Maravilha e uma nova Liga se reuniu.",
 "Para compreender a ruptura dos Renegados é preciso voltar à sua fundação. Bruce concebeu a divisão. Oliver e Dinah conduziram a equipe nas ruas.",
 "Depois da batalha, os Renegados se dissolveram. Os destinos de seus integrantes ajudam a explicar a composição das organizações do pós-guerra.",
 "Os arcos reunidos aqui atravessam gerações. Cada conflito deixa consequências na mesma linha histórica.",
 "O governo americano reorganizou sua força metahumana em torno da Authority. Stormwatch e WildC.A.T.s passaram a integrar essa estrutura.",
 "Em 2026, a Liga enfrentou a desconfiança pública com menos recursos. A Era Absoluta pertence à história desta mesma Terra.",
 "A incorporação de WildStorm exigiu rever a origem das organizações e distinguir seus programas experimentais das equipes permanentes.",
 "Este caderno registra correções de datas e formações. Para 2026, a revisão atribui a Jo Mullein a vaga de Jessica Cruz.",
 "Garth usou dois nomes em momentos distintos. A cronologia de Aqualad e Aquaman mostra por que cada identidade exige uma linha de sucessão própria.",
 "Um diário de voo liga a memória de Richard Grey Jr. aos que vieram depois. As biografias deste caderno permanecem propostas editoriais."
];
export const titleOf=(i:number)=>chapters[i][1].split("\n")[0].replace(/^# /,"");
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
 <p className="opening">{openings[page]}</p>
 {page>=9&&page<=15&&<p className="revision">Documento histórico com versões anteriores. Para os destinos definitivos, consulte as revisões 17 e 18. Troia morre em 2023 e Núbia a sucede.</p>}
 <hr/>
 </>
}
