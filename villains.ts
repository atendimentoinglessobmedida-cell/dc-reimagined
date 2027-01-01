import {catalog,events} from "./atlas";
export type Biography={
 theme:string;
 story:string;
 appearances:string[];
 connections:string[];
};
export const villains:Record<string,Biography>={};
function profile(name:string,theme:string,story:string,appearances:string[],connections:string[]){
 villains[name]={theme,story,appearances,connections};
}
profile("Magog","O comando do Batalhão",
 "David Reid surgiu em 2012, na mesma geração de Nightstar. Nove anos depois, assumiu a força apoiada por Luthor. Ao matar o Coringa, colocou Conner diante de uma escolha pública. Conner recusou a execução. Os dois voltariam a ter destinos ligados no Kansas. Magog sobreviveu à explosão que matou Tim Zanetti e Conner.",
 ["Geração do amanhã","Batalhão da Justiça","Magog","Kansas"],["Lex Luthor","Coringa","Tim Zanetti","Conner Kent","Parasita"]);
profile("Bane","A cadeira vazia em Gotham",
 "A vitória de Bane em 1993 encerrou a carreira de campo de Bruce Wayne. Azrael tomou o lugar do herói ferido até ser derrotado por Bruce Wayne Jr. A partir da aposentadoria, o primeiro Batman passou a organizar uma rede de agentes internacionais. A Corporação Batman nasceu das consequências dessa derrota.",
 ["Queda do Morcego"],["Bruce Wayne","Bruce Wayne Jr.","Jean-Paul Valley"]);
profile("Parasita","A catástrofe do Kansas",
 "Em 2022, a ação do Parasita provocou a explosão do terceiro Capitão Átomo durante a crise do Batalhão. Tim Zanetti morreu. Conner conseguiu retirar civis da zona atingida e perdeu a vida no resgate. A tragédia trouxe Kal-El e a rainha Diana de volta à vida pública.",
 ["Kansas","Reino do Amanhã"],["Tim Zanetti","Magog","Conner Kent","Clark Kent","Diana"]);
profile("Barbatos","Os metais de Khufu",
 "Em 2017, a ameaça de Barbatos chegou à infraestrutura da Terra por meio de metais exóticos. Damian encontrou apoio em Bashir al-Hassan, novo hospedeiro do espírito de Khufu. A intervenção marcou a estreia do Deus Gavião e preservou a linha própria de Gavião Negro.",
 ["Metal"],["Damian Wayne","Deus Gavião"]);
profile("Kobra","Infiltração nas agências",
 "Em 1989, a infiltração de Kobra mobilizou Amanda Waller e o Xeque-Mate. Flag Jr. investigou a operação. Os registros dessa crise distinguem a missão Team 7 das divisões que continuaram a operar depois dela.",
 ["The Janus Directive"],["Amanda Waller","Flag Jr."]);
profile("Glorious Godfrey","A disputa pela opinião pública",
 "Em 1986, o luto pela Crise Cósmica ainda dominava o debate sobre a atuação dos heróis. Godfrey explorou esse trauma. A Liga e a Aliança divergiram sobre quem deveria controlar as operações metahumanas. No ano seguinte, Waller reuniu uma nova formação do Esquadrão.",
 ["Lendas","Esquadrão Suicida"],["Amanda Waller","Anti-Monitor"]);
profile("Thomas Elliot","O cerco à família Wayne",
 "Em 2004, Elliot atacou uma família que já dividia entre várias pessoas o trabalho de proteger Gotham. Bruce Jr. usava o manto de Batman e Tim Drake atuava como Asa Noturna II. A história de Hush ocorre quinze anos depois da morte definitiva de Jason Todd.",
 ["Hush"],["Bruce Wayne Jr.","Tim Drake","Jason Todd"]);
profile("Tigress","A ruptura da Corporação Infinito",
 "Em 1946, Tigress integrou a turma orientada por Hipólita e Lee Travis. A convivência com Sandy e Dan Dyna-Mite terminou na traição de 1951. Dan morreu protegendo Sandy. A perda marcou a primeira geração de aprendizes do pós-guerra.",
 ["Corporação Infinito","Traição"],["Hipólita","Lee Travis","Dan Dyna-Mite","Sandy Hawkins"]);
profile("Terra","O fim de uma aliança",
 "A história de Terra entre os Titãs terminou em 1984. Ela traiu a equipe e morreu durante o Contrato de Judas. O episódio pertence à geração anterior à Crise Cósmica. As menções ao planeta Terra ficam fora desta ficha.",
 ["Contrato de Judas"],["Troia","Mutano"]);
profile("Defile","A disputa de 1995",
 "Defile e Helspont disputaram o controle de tecnologia kherubim e daemonita. A rivalidade mobilizou WildC.A.T.s e Stormwatch. Union, Backlash, Deathblow e o Xeque-Mate também intervieram, ampliando a operação para além das duas forças alienígenas.",
 ["WildStorm Rising"],["Helspont","Union","Marc Slayton"]);
profile("Parallax","A última guerra de Hal Jordan",
 "Em 1994, Hal Jordan assumiu a identidade de Parallax. A guerra de Zero Hora custou a vida de Hal, Kent Nelson, Ted Knight e Hector Hall. Quando John Stewart perdeu o anel, Kyle Rayner recebeu o setor. A passagem para Kyle preservou a sequência histórica dos Lanternas.",
 ["Zero Hora"],["Hal Jordan","John Stewart","Kyle Rayner","Kent Nelson"]);
profile("Darkseid","O domínio de Apokolips",
 "Em 1982, as colônias ameaçadas por Darkseid receberam ajuda de Adam Strange e do Marciano. Na Crise Final de 2008, a Equação Antivida levou a guerra à Terra. O Marciano e Metamorfo morreram durante a crise. Em 2016, a guerra de Apokolips coincidiu com a passagem de Kyle à função de Guardião.",
 ["Grande Escuridão","Crise Final","Darkseid War"],["J’onn J’onzz","Kyle Rayner","Metamorfo"]);
profile("Lex Luthor","Do aliado ocasional ao Batalhão",
 "Em 2014, Luthor colaborou contra uma coalizão criminosa por interesse próprio. Em 2020, preparou um programa de controle metahumano. Magog comandaria a força no ano seguinte. A morte de Luthor em 2023 segue proposta. Em 2025, remanescentes do aparato organizado por ele e Waller tentaram neutralizar poderes.",
 ["Forever Evil","Batalhão da Justiça","Reino do Amanhã","Absolute Power"],["Amanda Waller","Magog","Tim Zanetti"]);
profile("Brainiac","O colecionador de Colu",
 "A ameaça espacial de 1969 coincidiu com a saída de Carter Hall da Liga. Em 1991, Brainiac voltou a ameaçar a Terra em Pânico nos Céus. Kal-El ainda comandava a defesa com Adam Strange e os Guardiões. O confronto aconteceu um ano antes da queda de Superman.",
 ["Brainiac","Pânico nos Céus"],["Carter Hall","Clark Kent","Doomsday"]);
profile("Sinestro","O medo como arma",
 "A instabilidade de Oa ofereceu a Sinestro uma abertura em 2007. Sua tropa explorou o medo enquanto Kyle Rayner liderava a defesa do setor. Jessica Cruz só receberia a responsabilidade pelo setor 2814 quatro anos depois.",
 ["Guerra do Corpo de Sinestro"],["Kyle Rayner","Jessica Cruz"]);
profile("Anti-Monitor","A onda de destruição",
 "Na versão espacial da Crise de 1985, a energia liberada por Krona deu origem ao Antimonitor. O aviso do Marciano levou Barry e Hal a investigar. Kara Zor-El morreu em agosto, Barry em setembro. Os sobreviventes tiveram de reconstruir suas equipes na mesma Terra.",
 ["Crise Cósmica"],["Kara Zor-El","Barry Allen","Hal Jordan","J’onn J’onzz"]);
profile("Helspont","A frente daemonita",
 "A ameaça de Helspont motivou Jacob Marlowe a reunir os WildC.A.T.s em 1981. Em 1995, a disputa com Defile pela tecnologia das duas civilizações alienígenas atraiu Stormwatch e agentes terrestres para a mesma frente.",
 ["WildC.A.T.s","WildStorm Rising"],["Jacob Marlowe","Zealot","Defile"]);
profile("Tao","A rede por dentro",
 "Holden Carver infiltrou a rede de Tao em 2003. Um ano depois, Tao e Henry Bendix tentaram capturar o governo. Uma coalizão temporária de antigos agentes impediu o golpe. Em 2010, durante a catástrofe regional de World’s End, Tao traiu os aliados.",
 ["Sleeper","Coup d’État","World’s End"],["Henry Bendix","John Lynch","Grifter"]);
profile("Henry Bendix","A autoridade sobre a órbita",
 "Em 1986, Bendix dirigia a força orbital criada pela ONU. Em 1997, sabotou a iniciativa de The High. A sobrevivência de Apollo e Midnighter ao seu programa levou Jackson King a investigar outros casos. Depois da tentativa de golpe de 2004, a prisão de Bendix veio em 2010.",
 ["Stormwatch","Change or Die","Stormwatch Zero","Coup d’État","World’s End"],["Tao","Jackson King","Apollo","Midnighter"]);
profile("Circe","Entre Themyscira e Atlântida",
 "A Guerra dos Deuses marcou a história das amazonas em 1991. Duas décadas depois, a conspiração de Circe com Orm desencadeou a guerra contra os atlantes. Ártemis e Garth morreram. Jackson Hyde herdou o manto de Aquaman.",
 ["Guerra dos Deuses","Ponto de Ignição"],["Orm","Garth","Jackson Hyde","Ártemis"]);
profile("Coringa","O último ataque aos Wayne",
 "Na guerra de 2020, o Coringa atacou os recursos da família Wayne. Damian, Tim e os Renegados defenderam Gotham. O Coringa sobreviveu à derrota daquele ano. Em 2021, Magog o matou, pondo em evidência a divisão entre o Batalhão e os defensores da cidade.",
 ["Joker: Last Laugh","Joker War","Magog"],["Magog","Damian Wayne","Tim Drake"]);
profile("Doomsday","A queda de Superman",
 "O combate de 1992 levou Kal-El à morte clínica. Aço, Kon-El, Erradicador e Superman Ciborgue surgiram nesse intervalo. A regeneração kryptoniana permitiu que Clark voltasse em 1993 e vivesse no anonimato. Essa exceção se aplica apenas a Kal-El.",
 ["Morte de Superman","Queda do Morcego"],["Clark Kent","Conner Kent","John Henry Irons"]);
profile("Ra’s al Ghul","Os arquivos do Batman",
 "Em 1972, o confronto de Bruce com a Liga dos Assassinos abalou a relação entre Talia e o pai. Décadas depois, Ra’s roubou os protocolos que Bruce havia preparado antes da aposentadoria. Coube a Bruce Jr. enfrentar a crise de confiança provocada pelo roubo.",
 ["Saga de Ra's al Ghul","Torre de Babel"],["Talia","Bruce Wayne","Bruce Wayne Jr.","Damian Wayne"]);
profile("Orm","A guerra pelo trono",
 "A disputa pela soberania de Atlântida culminou em 2011. Orm conspirou com Circe e morreu na guerra que ajudou a desencadear. Arthur e Mera permaneceram no trono. Garth caiu em combate e Jackson Hyde passou a atuar como Aquaman.",
 ["Throne of Atlantis","Ponto de Ignição"],["Circe","Arthur Curry","Garth","Jackson Hyde"]);
profile("Vandal Savage","Conspirações históricas",
 "O catálogo da Terra única associa Savage a conspirações ao longo da história. Os manuscritos disponíveis ainda não identificam uma operação, uma organização ou uma data que permita situá-lo em uma batalha específica.",
 [],[]);
profile("Amanda Waller","O poder das agências",
 "Em 1972, Waller participou da formação do Xeque-Mate. Depois da morte do Sargento Aço, assumiu provisoriamente a Aliança. Reuniu o Esquadrão em 1987 e enfrentou a infiltração de Kobra em 1989. Em 1999, uma investigação transferiu o comando operacional para Flag Jr.",
 ["Xeque-Mate","Esquadrão Suicida","The Janus Directive","Crise governamental","Absolute Power"],["Kobra","Flag Jr.","Lex Luthor","Sargento Aço"]);
export const villainRows=catalog.find(([group])=>group==="Vilões")![1];
export const byTitle=new Map(events.map(e=>[e[1],e]));

