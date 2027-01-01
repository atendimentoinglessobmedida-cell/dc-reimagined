import {teams,chapters} from "./atlas";

export const rulings=[
 ["Kara Zor-El","Supergirl → Power Woman","04, 05, 07, 17","Nascimento proposto em 1925. Suspensa em 1938, chega em 1959. Estreia em 1960, muda de nome em 1970 e assume a vaga do Marciano em 1971. Morre definitivamente na Crise Cósmica, situada em 1985. Power Girl é referência visual da mesma pessoa."],
 ["Kara Kent","Superwoman","08, 09","Filha de Clark e Lois. Nascimento proposto em 1965. Assume sua identidade em 1990. Não sucede Kara Zor-El como Power Woman."],
 ["Deus Gavião","Bashir al-Hassan e Khufu","17, 18","A consolidação 18 antecipa a estreia para Metal, em 2017. Atua de forma independente em 2020. Morre em 2023. A sucessão de Gavião Negro segue outra linha."],
 ["Damian Wayne","Robin V → Batman IV","11, 15, 17","Robin em 2005 e Batman em 2007. Assume o comando estratégico dos Renegados em 2013. Recusa a Liga durante a crise. A data de 2024 marca a entrada na nova Liga."],
 ["Troia","Mulher-Maravilha","11, 12, 17","Sucede Diana em 2007. Com o retorno de Diana como rainha, Troia conserva o manto até sua morte em 2023. Núbia sucede em 2024."],
 ["Arthur Curry","Aquaman I → Rei Arthur","11, 18","Deixa o manto em 1998. Reina com Mera e permanece fora de Reino do Amanhã. Garth morre em 2011 na guerra entre atlantes e amazonas. Jackson Hyde o sucede."],
 ["Jo Mullein","Lanterna Verde","15, 17","A revisão 17 substitui a lotação anterior. Jessica Cruz ocupa a vaga de 2024 até sua morte proposta em 2026. Jo recebe o anel e a vaga do setor 2814. Simon Baz continua em outro setor."],
 ["Charles M. McNider","Meia-Noite I","02, 03, 18","Estreia em 1943. Entra na Sociedade da Justiça e deixa o campo em 1954. Morre em 1976. Midnight, dos Combatentes, é outra pessoa."],
 ["Beth Chapel","Meia-Noite II","06, 17, cronologia","Estreia em 1974, integra a Liga Europa em 1975 e morre na Invasão de 1988."],
 ["Pieter Anton Cross","Meia-Noite III","08, 17, Bíblia editorial","Assume em 1989 e encerra a carreira em 2020. A sucessão termina com o terceiro titular."],
 ["Tim Zanetti","Breach → Capitão Átomo III","12, 17, Bíblia editorial","Estreia em 2015 e integra o Batalhão de Magog. Morre na explosão do Kansas, em 2022. Ryan Choi é Átomo III, de outra linhagem."],
 ["Jason Todd","Robin II","08, Bíblia editorial","Morte definitiva em 1989. O Capuz Vermelho da Corporação Batman é outro agente. David Zavimbe é candidato à identidade."],
 ["Tim Drake","Robin III → Asa Noturna II → Oráculo II","08, 10, 11","Assume Oráculo após a morte de Barbara em 2016. O avatar de Bruce é um sistema digital. Bruce morreu em 2013."],
 ["Authority","Estrutura governamental","14, 16, 17","A coalizão de 2004 foi temporária. Após Reino do Amanhã, Jackson King supervisiona a Authority. WildC.A.T.s e Stormwatch são subdivisões. Gen13 foi um experimento."],
 ["Marciano","J’onn J’onzz · John Jones","05, 09, Bíblia editorial","Integrante da Liga de 1960. Kara assume sua vaga em 1971. Morre na Crise Final de 2008. M’gann inicia a carreira como Miss Marte e se torna Lady Marte em 2014."],
 ["Kal-El","Superman I","08, 12, 17","A morte clínica de 1992 é a única exceção autorizada. Após Conner morrer no Kansas, Kal-El retorna temporariamente. Christopher assume como Superman III em 2024."],
 ["Starman","Linha terrestre","15, 17","Ted se retira em 1954. Mikaal deixa o manto em 1970. David morre em 1982 e Jack em 2006. Will encerra a carreira em 2023. Thom assume em 2024. Farris pertence ao futuro e Gavyn usa identidade distinta."]
];
const league=teams[0][1].split(" · ");
export const snapshots:[number,string,string,string[]][]=[
 [1939,"Sociedade da Justiça","02","Hipólita, Jay Garrick, Alan Scott, Kent Nelson, Wesley Dodds, Rex Tyler, Ted Knight, Lee Travis, Greg Saunders, Giovanni Zatara, Richard Occult, Richard Grey Jr.".split(", ")],
 [1956,"Sociedade da Justiça suspensa","04","Hipólita, Flash, Amazing-Man, Fate, Liberty Belle, Pantera, Mulher-Gavião, Gavião Negro, Canário Negro, Átomo I".split(", ")],
 [1956,"Combatentes da Liberdade","04","Tio Sam, Sargento Aço, Comandante Aço, Homem-Borracha, Rick Flag Sr., Manhunter, Miss America, Ray, Air Wave, Firebrand II, Johnny Quick, Capitão Cometa".split(", ")],
 [1960,"Liga da Justiça","17","Diana, Superman, Oliver, Barry, Hal, Arthur, Marciano, Fate, Carter, Shiera, Dinah I, Pantera".split(", ")],
 [1966,"Renegados","11","Oliver Queen, Dinah Lance II, Questão, Besouro II, Metamorfo".split(", ")],
 [1977,"Liga Brasil","17","Fogo, Raio Negro, Troia, Homem-Borracha, Pantera II, El Dorado, Vulcão Negro, Starman III".split(", ")],
 [1981,"Aves de Rapina","11","Oráculo, Dinah II, Caçadora, Sombra da Noite".split(", ")],
 [2019,"Renegados","11","Damian, Olivia, Renee, Oráculo II, Azrael, Órfã, Capuz Vermelho, Caçadora, Batwoman II, Sombra da Noite".split(", ")],
 [2024,"Liga da Justiça","17",league.map(n=>n==="Jo Mullein"?"Jessica Cruz":n)],
 [2026,"Liga da Justiça","17",league],
 [2026,"Titãs","17","Estelar (mentora), Mutano (mentor), Terry, Kai-Ro, Mareena, Warhawk, Micron, Gear, Max, Zeta, Carrie Kelley".split(", ")]
];
export const outcomes=Array.from(chapters[17][1].matchAll(/^- (\d{4}) — (.+?) — (.+)$/gm),([,year,name,cause])=>[name,year,cause,"Documento 18 · Datas adicionais propostas"]);

export const archives:[number,string,string,string][]=[
 [1940,"Sete Soldados da Vitória","Resgate e inteligência. Sem baixas.","Lee Travis, Greg Saunders, Wing, Clock, Spider, Face, Miss Fury"],
 [1941,"Combatentes da Liberdade","Comando operacional do Sargento Aço. Tio Sam representa a organização.","Tio Sam, Sargento Aço, Lady Fantasma, Bomba Humana, Homem-Boneco, Spy Smasher, Bulletman, Bulletgirl, Americommando, Guardião, Robotman I, Midnight"],
 [1942,"Projeto M","Missão especial. Objetivo e baixas individuais sem confirmação.","Sargento Aço, Mazursky, Robert Crane, Roy Lincoln, Matthew Shrieve"],
 [1943,"Comando das Criaturas","Resgate e contenção. Vincent Velcoro morreu durante a missão.","Matthew Shrieve, Warren Griffith, Vincent Velcoro, Elliot Taylor, Myrna Rhodes, G.I. Robot"],
 [1944,"All-Star Squadron","Proteção civil. Wing, Liberator e Captain Battle morreram.","Hipólita, Lee Travis, Greg Saunders, Charles M. McNider, Lady Fantasma, Spy Smasher, Americommando, Guardião, Miss Fury, Woman in Red, Sir Justin, Captain Battle, Liberator, Wing"],
 [1962,"Guardiões Globais","Primeira formação da ONU.","Blackhawk, Green Turtle, Flame, Daredevil, Musketeer, Ranger, Legionary, Bushmaster"],
 [1964,"Titãs","Retomada da Corporação Infinito. Pantera e Átomo I são mentores.","Pantera, Átomo I, Dick Grayson, Speedy, Kid Flash, Garth, Troia, Kara Zor-El"],
 [1972,"Xeque-Mate","Divisão da Aliança da Justiça.","Sargento Aço, Harry Stein, King Faraday, Amanda Waller"],
 [1975,"Liga Europa","Embaixada de Paris.","Capitão Átomo, Homem-Animal, Cavaleiro II, Sombra da Noite, Fate II, Beth Chapel, Mosqueteiro II, Godiva"],
 [1978,"Liga África","Embaixada regional.","Vixen, Amazing-Man II, Impala, Doutor Névoa, Senhor Incrível II, Freedom Beast, Isis, Tigre de Bronze"],
 [1979,"Liga China","Embaixada regional.","Médico Perfeito, General de Ferro, Arqueiro Celestial, Senhor do Trovão, Jade, Judomaster II, Samurai, Sol Nascente"],
 [1980,"Team 7","Missão com exposição ao fator Gen.","John Lynch, Cole Cash, Michael Cray, Marc Slayton, Jackson Dane, Alex Fairchild, Stephen Callahan, Philip Chang"],
 [1981,"WildC.A.T.s","Jacob Marlowe reúne a equipe contra Helspont.","Jacob Marlowe, Zealot, Grifter, Spartan, Maul, Voodoo, Warblade, Void"],
 [1986,"Stormwatch","Força orbital sob Bendix.","Battalion, Diva, Fuji, Hellstrike, Winter, Stratos, Cannon"],
 [1987,"Esquadrão Suicida","Operação de Amanda Waller.","Flag Jr., Pistoleiro, Bumerangue, Vertigo, Magia, Plastique, Nevasca, Multiplex"],
 [1987,"Wetworks","Combate às facções vampíricas.","Jackson Dane, Grail, Mother One, Pilgrim, Jester, Dozer, Crossbones"],
 [1997,"Justiça Jovem","Cyborg e Troia orientam a turma.","Cyborg, Troia, Tim Drake, Superboy, Bart Allen, Amazona, Segredo, Flechette"],
 [1999,"Planetary","Investigação dos Four.","Elijah Snow, Jakita Wagner, Drummer"],
 [2002,"Gen13","Sobreviventes do experimento. Transferências graduais para a Justiça Jovem.","Fairchild, Grunge, Freefall, Rainmaker, Burnout"],
 [2021,"Batalhão da Justiça","Força federal apoiada por Lex Luthor. Relação parcial.","Magog, Capitão Átomo III, Alloy, Pacificador II, Judomaster II"]
];
