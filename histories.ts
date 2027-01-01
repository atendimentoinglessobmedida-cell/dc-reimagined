import {sketches} from "./sketches";
import {portraits} from "./portraits";
import {biographies} from "./atlas";
import {type Biography} from "./villains";
export const histories:Record<string,Biography>={...portraits,...sketches};
function write(name:string,theme:string,story:string,events:string,links:string){
 histories[name]={theme,story,appearances:events.split("|"),connections:links.split("|")};
}
write("Bruce Wayne","Batman · O fundador que ficou de fora",
 "Quando a Sociedade se tornou Liga em 1960, Bruce ajudou a reorganizar a instituição sem ocupar uma das doze vagas. Seis anos depois, financiou os Renegados. A derrota para Bane em 1993 mudou o alcance de seu trabalho. Aposentado, criou a Corporação Batman. Bruce morreu em 2013. O avatar consultado pelos aliados desde 2016 conserva parte de seus conhecimentos.",
 "Novos símbolos|Liga da Justiça|Renegados|Queda do Morcego|Morte de Bruce|Oráculo II","Bane|Bruce Wayne Jr.|Damian Wayne|Barbara Gordon");
write("Bruce Wayne Jr.","Batman · Entre Azrael e Damian",
 "Filho de Bruce e Selina, derrotou Azrael depois da queda do pai. Já como Batman, precisou responder pelo roubo dos protocolos do antecessor na Torre de Babel. Três anos depois, Thomas Elliot atacou a família. Em 2007, Bruce Jr. passou a dirigir a empresa Wayne e deixou o manto para Damian.",
 "Queda do Morcego|Torre de Babel|Hush|Sucessões","Jean-Paul Valley|Thomas Elliot|Damian Wayne");
write("Damian Wayne","Batman IV · A escolha dos Renegados",
 "Em 2005, Stephanie encerrou sua passagem como Robin antes que Damian assumisse. Dois anos depois, o filho de Bruce e Talia tornou-se Batman. Com a morte do pai, passou a coordenar os Renegados. Durante Reino do Amanhã, preferiu permanecer com a equipe que protegia civis. Aceitou entrar na nova Liga em 2024, depois da dissolução dos Renegados.",
 "War Games|Sucessões|Morte de Bruce|Metal|Joker War|A nova Liga","Stephanie Brown|Bruce Wayne Jr.|Deus Gavião|Carrie Kelley");
write("Barbara Gordon","Oráculo · Outra maneira de atuar",
 "Barbara estreou como Batgirl em 1965. Um ferimento a afastou das ruas em 1976. Como Oráculo, passou a coordenar informações para os Renegados e, em 1981, ajudou a formar as Aves de Rapina. Em 2000, trabalhou com o Senhor Incrível para impedir um colapso orbital. Tim Drake assumiu o posto após sua morte em 2016.",
 "Batgirl|Oráculo|Aves de Rapina|DC One Million|Oráculo II","Dinah Lance|Stephanie Brown|Tim Drake");
write("Tim Drake","Oráculo II · Aprendiz de duas gerações",
 "A investigação sobre as identidades dos heróis começou em 1984. Tim treinou com Bruce e Dick e assumiu Robin em 1990, depois da morte de Jason. Em 2000, passou a usar Asa Noturna II. Quando Barbara morreu, Tim trocou a linha de frente pela coordenação de operações. Em 2020, defendeu Gotham como Oráculo II.",
 "Contrato de Judas|Robin III|Novos mantos|Oráculo II|Joker War","Jason Todd|Dick Grayson|Barbara Gordon|Damian Wayne");
write("Dick Grayson","Robin Vermelho · A primeira troca de manto",
 "Dick acompanhou a formação dos Titãs e em 1970 saiu para trabalhar como Asa Noturna. Anos depois, ajudou Bruce a preparar Tim para ocupar o lugar de Robin. Em 2000, adotou Robin Vermelho e Tim passou a ser Asa Noturna II. A morte de Dick em 2023 continua entre as propostas do documento 12.",
 "Titãs|Novos caminhos|Novos mantos","Tim Drake|Estelar|Mar’i Grayson");
write("Jason Todd","Robin II · Uma perda definitiva",
 "Jason começou o treinamento em 1971 e ocupou o posto de Robin II. Em 1974, entrou nos Titãs com Estelar, Ravena e Cyborg. Morreu em 1989. A aparição posterior do Capuz Vermelho pertence à história de outro agente da Corporação Batman.",
 "Power Woman|Robin II|Nova geração|Perdas","Dick Grayson|Tim Drake|Capuz Vermelho");
write("Stephanie Brown","Batgirl II · Três identidades",
 "Em 1998, Stephanie atuava como Spoiler enquanto Cassandra Cain se apresentava como Órfã. Em 2000, tornou-se Robin IV. Sobreviveu à guerra criminosa de 2005, ano em que já havia deixado Robin para assumir Batgirl II. A vaga de Robin passou a Damian.",
 "Rei Arthur|Novos mantos|War Games","Cassandra Cain|Barbara Gordon|Damian Wayne");
write("Clark Kent","Superman · A vida depois de Doomsday",
 "Os primeiros resgates anônimos de Clark inspiraram Oliver antes da estreia pública de Superman em 1958. Clark ajudou a fundar a Liga em 1960. Em 1992, a luta com Doomsday resultou em morte clínica. A regeneração permitiu seu retorno à vida civil. Após perder Conner no Kansas, Clark voltou à ação por um curto período e se retirou em 2024.",
 "Segunda era|Novos símbolos|Morte de Superman|Kansas|A nova Liga","Doomsday|Conner Kent|Christopher Kent|Kara Zor-El");
write("Kara Zor-El","Power Woman · O tempo de Krypton",
 "A proposta de 1925 para o nascimento de Kara a coloca treze anos antes de Kal-El. A animação suspensa interrompeu seu envelhecimento em 1938. Ela chegou em 1959 e estreou como Supergirl em 1960. Em 1970, passou a usar Power Woman. Morreu salvando Superman e uma população planetária na Crise de 1985.",
 "Novos legados|Liga da Justiça|Novos caminhos|Power Woman|Crise Cósmica","Kara Kent|Clark Kent|Anti-Monitor");
write("Kara Kent","Superwoman · A filha de Lois e Clark",
 "O documento 08 situa o nascimento de Kara Kent em 1965. Seu irmão Joel seguiu a vida civil. Ela adotou o nome Superwoman em 1990, cinco anos depois da morte de Kara Zor-El. A distinção entre as duas é essencial para acompanhar os registros da família.",
 "Robin III","Joel Kent|Kara Zor-El|Clark Kent");
write("Conner Kent","Superman II · A escolha no Kansas",
 "Kon-El surgiu após a queda de Kal-El. Ainda como Superboy, enfrentou a ameaça de Imperiex antes de assumir Superman II. Em 2013, iniciou o treinamento de Christopher. Recusou a execução defendida por Magog e morreu salvando civis depois da explosão de Tim Zanetti em 2022.",
 "Morte de Superman|Our Worlds at War|Superman II|Kansas","Christopher Kent|Magog|Tim Zanetti");
write("Christopher Kent","Superman III · Onze anos de formação",
 "A família Kent acolheu Christopher ainda criança. Em 2013, aos quinze anos na cronologia proposta, começou a treinar com Conner. A morte do mentor em 2022 foi seguida pelo breve retorno de Kal-El. Christopher só assumiu o manto em 2024. Na Era Absoluta, precisou conciliar a herança kryptoniana com os recursos reduzidos da Liga.",
 "New Krypton|Kansas|A nova Liga|A Era Absoluta","Conner Kent|Clark Kent|Núbia");
write("Tim Zanetti","Capitão Átomo III · De Breach ao Kansas",
 "Nathaniel Adam morreu em 2006 e Cameron Scott assumiu no ano seguinte. Após a morte de Cameron em 2014, Tim Zanetti deixou o nome Breach e se tornou o terceiro Capitão Átomo. Em 2021, serviu sob Magog. O ataque do Parasita no Kansas provocou sua explosão fatal. Ryan Choi era o terceiro Átomo, de uma sucessão distinta.",
 "Cadmus|Magog|Kansas","Nathaniel Adam|Cameron Scott|Magog|Parasita|Ryan Choi");
write("Hipólita","Mulher-Maravilha I · A primeira geração",
 "Em 1915, Hipólita socorreu vítimas da guerra no Mediterrâneo. Em dezembro de 1939, reuniu a Sociedade da Justiça. Durante a guerra, comandou a missão All-Star Squadron. Em 1946, passou a orientar, ao lado de Lee Travis, uma turma de aprendizes que incluía Tigress e Sandy.",
 "O despertar|Sociedade da Justiça|All-Star Squadron|Corporação Infinito","Lee Travis|Tigress|Diana");
write("Diana","A rainha que voltou à batalha",
 "Diana surgiu em 1958 e participou da ruptura que deu origem à Liga. Em 2007, deixou a atuação como Mulher-Maravilha para reinar em Themyscira. Retornou ao lado de Kal-El depois do desastre do Kansas. Durante Reino do Amanhã, a rainha combateu ao lado de uma geração que já reconhecia Troia como Mulher-Maravilha.",
 "Novos símbolos|Liga da Justiça|Sucessões|Kansas|A nova Liga","Hipólita|Troia|Núbia");
write("Troia","Mulher-Maravilha · Dos Titãs à última batalha",
 "Troia integrou a geração juvenil de 1964. Em 1977, ajudou a compor a Liga Brasil. Vinte anos depois, orientou a Justiça Jovem com Cyborg. Herdou o manto de Diana em 2007 e permaneceu Mulher-Maravilha até morrer em Reino do Amanhã, em 2023.",
 "Titãs|Liga Brasil|Justiça Jovem|Sucessões|Reino do Amanhã","Diana|Núbia|Cyborg");
write("Núbia","Mulher-Maravilha V · A Liga reconstruída",
 "Depois da morte de Troia, Núbia assumiu o nome Mulher-Maravilha em 2024. Na formação de doze titulares, dividiu a responsabilidade de reconstrução com Christopher e Damian. Em 2026, as restrições impostas à Liga tornaram a confiança pública uma questão central para sua geração.",
 "Reino do Amanhã|A nova Liga|A Era Absoluta","Troia|Diana|Christopher Kent");
write("Arthur Curry","Rei Arthur · O trono e a equipe",
 "Arthur estreou como Aquaman em 1959. No ano seguinte, integrou a Liga. Em 1998, entregou o posto e a vaga a Garth para governar com Mera. Depois da guerra de 2011, permaneceu em Atlântida, dedicado à reconstrução. Ficou fora de Reino do Amanhã.",
 "Novos legados|Liga da Justiça|Rei Arthur|Ponto de Ignição","Garth|Jackson Hyde|Orm");
write("Garth","Aquaman II · O primeiro Aqualad",
 "De 1959 a 1970, Garth usou o nome Aqualad. Passou pela identidade de Tempestade e em 1998 assumiu a vaga de Arthur. Em 2011, morreu na guerra entre amazonas e atlantes. O Aqualad de então, Jackson Hyde, recebeu o manto.",
 "Titãs|Rei Arthur|Ponto de Ignição","Arthur Curry|Jackson Hyde|Orm");
write("Jackson Hyde","Aquaman III · Do aprendizado à orientação",
 "Jackson tornou-se Aqualad em 2008 e passou três anos nesse posto. Depois da morte de Garth, assumiu Aquaman III. Em 2025, passou a orientar Kal Duran, terceiro Aqualad e pessoa distinta de Jackson nesta continuidade.",
 "Aqualad II|Ponto de Ignição|Aqualad III","Garth|Arthur Curry|Kal Duran");
write("Dinah Lance","Canário Negro II · A direção dos Renegados",
 "Dinah sucedeu a mãe em 1965. Em 1966, ela e Oliver começaram a conduzir as missões urbanas da divisão financiada por Bruce. Em 1981, participou das Aves de Rapina. Liderou os Renegados após a aposentadoria de Oliver. Olivia assumiu o manto em 2011.",
 "Batgirl|Renegados|Aves de Rapina|Ponto de Ignição","Dinah Drake|Oliver Queen|Olivia Queen");
write("Oliver Queen","Arqueiro Verde · Antes da estreia de Superman",
 "Oliver conheceu as histórias de resgates anônimos de Clark antes de sair às ruas em 1957. Ajudou a fundar a Liga e levou a experiência das ruas aos Renegados com Dinah. Em 1995, aposentou-se. Connor Hawke assumiu o arco e Dinah ficou à frente da equipe.",
 "Segunda era|Liga da Justiça|Renegados","Clark Kent|Dinah Lance|Connor Hawke");
write("Bart Allen","Flash IV · A geração da Justiça Jovem",
 "Filho de Don Allen, Bart cresceu na mesma época de seus companheiros. Em 1997, atuou como Impulso na turma orientada por Cyborg e Troia. Em 2011, assumiu Flash IV. A sabotagem do centro de recuperação em 2018 atingiu sua geração, e Bart integrou a nova Liga em 2024.",
 "Justiça Jovem|Ponto de Ignição|Heroes in Crisis|A nova Liga","Don Allen|Troia|Jessica Cruz");
write("Jessica Cruz","Lanterna Verde · A cadeira de 2024",
 "Kyle encerrou a responsabilidade pelo setor antes da passagem do anel a Jessica em 2011. Em 2024, foi Jessica quem representou o setor 2814 na nova Liga. Na versão proposta para 2026, morreu defendendo o setor e Jo Mullein recebeu o anel.",
 "Guerra dos Lanternas Verdes|A nova Liga|A Era Absoluta","Kyle Rayner|Jo Mullein|Simon Baz");
write("Jo Mullein","Lanterna Verde · A sucessão de Jessica",
 "A revisão do documento 17 situa Jo no setor 2814 depois da morte proposta de Jessica em 2026. A transferência inclui a vaga na Liga. Simon Baz segue responsável por outro setor, preservando uma única titularidade terrestre.",
 "A Era Absoluta","Jessica Cruz|Simon Baz");
write("Freddy Freeman","Shazam II · Depois do Batalhão",
 "Durante a crise de Reino do Amanhã, Freddy ainda era Kid Shazam. Billy rompeu o controle exercido pelo Batalhão e se tornou mago. Em 2024, Freddy assumiu Shazam II e entrou na Liga. Em 2026, Whiz, seu filho com Mary, começou a acompanhar a família.",
 "Reino do Amanhã|A nova Liga|Whiz","Billy Batson|Mary Bromfield|Whiz");
write("Mar’i Grayson","Nightstar · A geração de 2012",
 "Filha de Dick e Estelar, Mar’i surgiu como Nightstar na geração em que também estreou Magog. Os dois seguiram caminhos diferentes. Depois do desastre do Kansas e da batalha de 2023, Nightstar passou a integrar a nova Liga, ao lado de Olivia Queen e Jaime Reyes.",
 "Geração do amanhã|A nova Liga","Dick Grayson|Estelar|Olivia Queen");
write("Deus Gavião","Bashir al-Hassan · O espírito de Khufu",
 "Em 2017, a união de Bashir com o espírito de Khufu deu origem ao Deus Gavião. Participou da defesa contra Barbatos e atuava independentemente em 2020. Morreu na batalha de 2023. A história de Carter, Fel Andar e Katar pertence ao legado separado de Gavião Negro.",
 "Metal|Batalhão da Justiça|Reino do Amanhã","Barbatos|Damian Wayne|Carter Hall");
write("J’onn J’onzz","Marciano · O primeiro alerta",
 "John Jones integrou a Liga de 1960 como Marciano. Kara assumiu sua vaga em 1971. Em 1985, o Marciano alertou a equipe sobre o avanço da destruição no espaço. Morreu em 2008 na Crise Final, ano em que M’gann entrou na Justiça Jovem como Miss Marte.",
 "Liga da Justiça|Power Woman|Crise Cósmica|Crise Final","Kara Zor-El|Darkseid|M'gann");

export const proposedNames=new Set(biographies.map(b=>b[0]));
for(const [name,role,birth,start,end,death,text] of biographies){
 const mantle=role.replace(/ [IVX]+$/,"");
 const peers=biographies.filter(b=>b[0]!==name&&b[1].replace(/ [IVX]+$/,"")===mantle);
 histories[name]={theme:role+" · Biografia proposta",
 story:"Nascimento em "+birth+". Estreia em "+start+". "+text+
 (end?" A atuação termina em "+end+".":"")+(death?" Ano da morte registrado na proposta: "+death+".":""),
 appearances:[],connections:peers.map(b=>b[0])};
}


write("Charles M. McNider","Meia-Noite I · A vaga de Richard Occult",
 "Em 1943, Charles M. McNider entrou na Sociedade quando Richard Occult se aposentou. No ano seguinte, participou da missão de proteção civil All-Star Squadron. A perseguição política de 1954 o afastou do campo. Charles viveu até 1976 e pôde acompanhar o início da carreira de Beth. O agente Midnight dos Combatentes seguiu outra trajetória.",
 "Comando das Criaturas|All-Star Squadron|Caça às bruxas|Destino — Charles M. McNider","Beth Chapel|Pieter Anton Cross|Midnight");
write("Beth Chapel","Meia-Noite II · A embaixada de Paris",
 "Vinte anos depois da saída de Charles, Beth estreou em 1974. Em 1975, integrou a primeira formação da Liga Europa, em Paris, ao lado de Godiva e do Mosqueteiro II. A Invasão de 1988 custou a vida de Beth e de Godiva. O segundo mandato terminou ali.",
 "Nova geração|Liga Europa|Invasão","Charles M. McNider|Pieter Anton Cross|Godiva");
write("Pieter Anton Cross","Meia-Noite III · O último titular",
 "Pieter Anton Cross assumiu em 1989, no ano seguinte à morte de Beth. Em 1994 passou a integrar a Liga Europa e continuou a servir na embaixada no novo milênio. Sobreviveu à dissolução da estrutura regional em 2019. Sua aposentadoria, em 2020, encerrou a história dos três Meia-Noite.",
 "Perdas|Dissolução|Batalhão da Justiça","Charles M. McNider|Beth Chapel");

write("Jay Garrick","Flash I · Da fundação ao último resgate",
 "Em 1938, Jay surgiu entre os pioneiros da primeira geração. No ano seguinte, sentou-se à mesa de Hipólita. Quando a Crise de 1985 exigiu o retorno de antigos aliados, Jay voltou para a emergência. Morreu em 2009, na Noite Mais Densa, décadas depois de Barry ter assumido o nome Flash.",
 "Primeira geração|Sociedade da Justiça|Crise Cósmica|Noite Mais Densa","Barry Allen|Alan Scott|Hipólita");
write("Barry Allen","Flash II · O último setembro",
 "Barry estreou em 1959 e esteve entre os doze fundadores da Liga. Em 1983, partiu com Hal para investigar uma ameaça no espaço. Wally assumiu sua vaga. Dois anos depois, Barry morreu protegendo o sistema solar. A guerra de 2011 ocorreu sem qualquer intervenção temporal do velocista.",
 "Novos legados|Liga da Justiça|Ameaça espacial|Crise Cósmica","Jay Garrick|Wally West|Hal Jordan");
write("Wally West","Flash III · A cadeira de Barry",
 "Entre os jovens Titãs, Wally correu como Kid Flash. Em 1983, recebeu a vaga de Barry na Liga quando o veterano partiu para o espaço. A morte de Barry em 1985 encerrou a possibilidade de retorno do mentor. O legado seguiu até a passagem a Bart em 2011.",
 "Titãs|Ameaça espacial|Crise Cósmica|Ponto de Ignição","Barry Allen|Bart Allen");
write("Alan Scott","Lanterna Verde I · Um anel perdido",
 "Alan integrou a Sociedade desde a fundação. Em 1952, a perda do anel e da bateria encerrou sua carreira. Amazing-Man recebeu a vaga na equipe, enquanto o setor aguardava um novo Lanterna. Alan voltou sem o anel durante a Crise de 1985 e morreu na Noite Mais Densa.",
 "Sociedade da Justiça|O fim do primeiro Lanterna|Crise Cósmica|Noite Mais Densa","Amazing-Man|Hal Jordan|Jay Garrick");
write("Hal Jordan","Lanterna Verde · Da Liga a Parallax",
 "Em 1959, Hal ocupou o setor que Alan deixara. A investigação de 1983 abriu espaço para John Stewart na Liga. Durante Millennium, Hal voltou a investigar como veterano. Em 1994, assumiu a identidade de Parallax e morreu na guerra interplanetária de Zero Hora.",
 "Novos legados|Ameaça espacial|Millennium|Zero Hora","Alan Scott|John Stewart|Parallax");
write("John Stewart","Lanterna Verde · A defesa do setor",
 "Quando Hal partiu com Barry em 1983, John ocupou uma vaga na Liga. Em Millennium, a responsabilidade pelo setor já era sua. Depois de perder o anel na época de Zero Hora, viu Kyle assumir a função. A proposta familiar do documento 10 liga John e Shayera a Rex Stewart.",
 "Ameaça espacial|Millennium|Zero Hora","Hal Jordan|Kyle Rayner|Warhawk");
write("Kyle Rayner","Lanterna Guardião · Depois de Oa",
 "Kyle sucedeu John na crise de 1994. Durante a Noite Final, ajudou a preservar populações ameaçadas pelo Devorador de Sóis. Em 2007, liderou a resistência contra a tropa de Sinestro. Deixou o setor antes de Jessica assumir e tornou-se Lanterna Guardião em 2016.",
 "Zero Hora|Noite Final|Guerra do Corpo de Sinestro|Darkseid War","John Stewart|Sinestro|Jessica Cruz");
write("Simon Baz","Lanterna Verde · Outro setor",
 "Simon entrou em atividade em 2013, quando Jessica Cruz já defendia o setor 2814. Foi designado para outro setor e manteve esse posto durante a sucessão de 2026. A vaga terrestre de Jessica passou diretamente a Jo Mullein.",
 "Simon Baz|A Era Absoluta","Jessica Cruz|Jo Mullein");
write("Ted Knight","Starman I · O fim da primeira carreira",
 "Ted entrou na Sociedade em 1939. A perseguição política o afastou do campo em 1954. Mikaal assumiu o nome no ano seguinte. Ted colaborou na emergência de 1985 como veterano e morreu na guerra de Zero Hora, em 1994.",
 "Sociedade da Justiça|Caça às bruxas|Crise Cósmica|Zero Hora","Mikaal Tomas|Kent Nelson");
write("Mikaal Tomas","Starman II · Os anos de suspensão",
 "Em 1955, quando Sociedade e Corporação Infinito suspenderam as atividades, Mikaal sucedeu Ted. Manteve o manto até 1970. A saída permitiu que David Knight estreasse como terceiro Starman em 1971.",
 "Suspensão|Starman — Mikaal Tomas|Power Woman","Ted Knight|David Knight");
write("David Knight","Starman III · A embaixada brasileira",
 "David assumiu em 1971, um ano depois da saída de Mikaal. Em 1977, juntou-se a Fogo, Troia e aos demais fundadores da Liga Brasil. Morreu em 1982. Jack recebeu o nome ainda naquele ano.",
 "Power Woman|Liga Brasil|Legados e ideologia","Mikaal Tomas|Jack Knight|Troia");
write("Jack Knight","Starman IV · Dois conflitos cósmicos",
 "A morte de David em 1982 levou Jack ao posto de Starman. Sua carreira atravessou a Crise de 1985 e terminou na guerra entre Rann e Thanagar em 2006. Will Payton assumiu no ano seguinte.",
 "Legados e ideologia|Crise Infinita|Starman — Will Payton","David Knight|Will Payton");
write("Will Payton","Starman V · A passagem para Thom",
 "Em 2007, depois da morte de Jack, Will passou a usar o manto. Encerrou sua atuação em 2023. O fim do mandato abriu caminho para a estreia de Thom em 2024. O encerramento da carreira, por si só, não estabelece uma morte.",
 "Starman — Will Payton","Jack Knight|Thom Kallor");
write("Thom Kallor","Starman VI · Um herdeiro contemporâneo",
 "Thom começou a atuar em 2024, após a saída de Will Payton. Sua origem pertence à época de reconstrução da Liga. Gavyn conserva a identidade cósmica própria e Farris permanece reservado a um período posterior.",
 "Starman — Will Payton|A nova Liga","Will Payton|Farris");
write("Wesley Dodds","Sandman I · A cadeira de Carter",
 "Wesley integrou a Sociedade fundada em dezembro de 1939. Morreu em serviço em 1942. Carter Hall assumiu a vaga na equipe, enquanto o legado de Sandman passou a Sandy. Os dois lugares que Wesley deixou tiveram sucessores diferentes.",
 "Primeira geração|Sociedade da Justiça|Projeto M","Sandy Hawkins|Carter Hall");
write("Sandy Hawkins","Sandman · O sobrevivente da Corporação",
 "Na turma de 1946, Sandy treinou com Dan Dyna-Mite sob a orientação de Hipólita e Lee Travis. Em 1951, sobreviveu à traição de Tigress graças a Dan. A sucessão do nome Sandman liga sua história a Wesley Dodds.",
 "Corporação Infinito|Traição","Dan Dyna-Mite|Wesley Dodds|Tigress");
write("Dan Dyna-Mite","Corporação Infinito · A defesa de Sandy",
 "Dan entrou no grupo juvenil de Hipólita e Lee Travis em 1946. Em 1951, durante a traição de Tigress, morreu protegendo Sandy. Seu nome aparece ao lado do de Dan Garret nos registros porque os dois foram confundidos em versões anteriores.",
 "Corporação Infinito|Traição","Sandy Hawkins|Tigress|Dan Garret");
write("Midnight","Combatentes da Liberdade · A primeira formação",
 "Midnight já atuava em 1936, quando Hipólita retomou a atividade. Em 1941, integrou os Combatentes sob o comando operacional do Sargento Aço. Charles M. McNider só entrou na Sociedade em 1943. A semelhança dos nomes não cria um vínculo sucessório.",
 "Expansão|Combatentes da Liberdade","Sargento Aço|Charles M. McNider");
write("Sargento Aço","Comando de campo · Da guerra à Crise",
 "Em 1941, o Sargento Aço comandava as operações representadas por Tio Sam. Participou do Projeto M e, décadas depois, da formação do Xeque-Mate. Morreu impedindo um confronto por tecnologia alienígena durante a Crise de 1985. Waller assumiu provisoriamente a Aliança.",
 "Combatentes da Liberdade|Projeto M|Xeque-Mate|Crise Cósmica","Amanda Waller|Tio Sam");
write("Terry Sloane","Senhor Incrível · A perseguição",
 "O primeiro Senhor Incrível estreou em 1943 e integrou a Sociedade no fim da guerra. Em 1951, foi assassinado durante uma perseguição. A vaga que ocupava na equipe passou a Al Pratt, o primeiro Átomo.",
 "Comando das Criaturas|Fim da guerra|Traição","Al Pratt|Charles M. McNider");
write("Al Pratt","Átomo I · Uma carreira de mentor",
 "Al estreou em 1941. Dez anos depois, ocupou a cadeira deixada por Terry Sloane na Sociedade. Em 1964, orientou os jovens Titãs ao lado de Ted Grant. O nome Átomo passou a Ray Palmer e, depois, a Ryan Choi.",
 "Traição|Titãs","Terry Sloane|Ted Grant|Ray Palmer");
write("Ted Grant","Pantera · Entre a Sociedade e os Titãs",
 "Ted estreou em 1941 e entrou na Sociedade após a aposentadoria de Greg Saunders. Em 1960, esteve na primeira formação da Liga. Ray Palmer ocupou a vaga em 1961 e Ted voltou à formação de aprendizes com Al Pratt em 1964.",
 "Liga da Justiça|Novos vigilantes|Titãs","Greg Saunders|Al Pratt|Ray Palmer");
write("Ray Palmer","Átomo II · Da estreia à transferência",
 "Em 1961, Ray passou a ocupar a vaga de Pantera na Liga. Permaneceu ligado à equipe durante a reconstrução posterior à Crise. Em 1998, aposentou-se e Ryan Choi deixou a embaixada chinesa para entrar na formação central.",
 "Novos vigilantes|Rei Arthur","Al Pratt|Ryan Choi");
write("Ryan Choi","Átomo III · Da China à Liga",
 "A saída de Ray Palmer abriu a vaga central para Ryan em 1998. Em 2024, Ryan passou aos Guardiões Globais. A semelhança de títulos com Tim Zanetti provocou confusão nos relatos do Kansas. Ryan pertence à sucessão iniciada por Al Pratt.",
 "Rei Arthur|A nova Liga","Ray Palmer|Tim Zanetti");
write("Nathaniel Adam","Capitão Átomo I · A frente europeia",
 "Nathaniel apareceu em 1961. Em 1975, entrou na formação de Paris com Beth Chapel. Na Crise de 1985, denunciou uma tentativa de captura de tecnologia alienígena. Morreu em 2006, na guerra de Rann e Thanagar.",
 "Novos vigilantes|Liga Europa|Crise Cósmica|Crise Infinita","Beth Chapel|Cameron Scott");
write("Cameron Scott","Capitão Átomo II · Entre duas gerações",
 "Depois da morte de Nathaniel Adam na Crise Infinita, Cameron assumiu em 2007. O documento 12 encerra sua carreira com a morte em 2014. Tim Zanetti, até então conhecido como Breach, recebeu o manto no ano seguinte.",
 "Crise Infinita|Cadmus","Nathaniel Adam|Tim Zanetti");
write("Carter Hall","Gavião Negro · A vaga de Sandman",
 "Carter estreou em 1940 e entrou na Sociedade após a morte de Wesley em 1942. Integrou a Liga de 1960 com Shiera. Em 1969, Metamorfo assumiu sua vaga. A morte de Carter em 2000 antecede a aparição de Bashir em dezessete anos.",
 "Sete Soldados|Projeto M|Liga da Justiça|Brainiac|Destino — Carter Hall","Shiera Hall|Fel Andar|Deus Gavião");
write("Shiera Hall","Mulher-Gavião · As duas primeiras equipes",
 "Shiera estreou em 1940. Fez parte da Sociedade suspensa na década de 1950 e da Liga em 1960. Em 1963, Batman assumiu a vaga. A carreira posterior de Shayera Hol pertence a uma pessoa distinta.",
 "Sete Soldados|Liga da Justiça|Aliança da Justiça","Carter Hall|Shayera Hol");
write("Fel Andar","Gavião Negro II · O infiltrado",
 "Fel Andar ocupou o manto em 1989. Em 1991, foi desmascarado e perdeu o direito de usá-lo. A passagem de Fel terminou quinze anos antes de Katar Hol assumir a terceira posição da linhagem.",
 "Perdas|Guerra dos Deuses|Crise Infinita","Carter Hall|Katar Hol");
write("Katar Hol","Gavião Negro III · O caminho de Thanagar",
 "Katar atuava em Thanagar quando Adam Strange evitou a crise diplomática de 1967. Participou da defesa cósmica em 1985 e assumiu o manto em 2006. Morreu durante a crise institucional de 2019. Shayera sobreviveu.",
 "Guerra Rann–Thanagar: antecedentes|Crise Cósmica|Crise Infinita|Dissolução","Shayera Hol|Fel Andar|Adam Strange");
write("Shayera Hol","Mulher-Gavião · A sobrevivente de Thanagar",
 "Shayera já atuava em Thanagar em 1967. Combateu ao lado de Katar na Crise de 1985 e assumiu o manto de Mulher-Gavião em 2006. Sobreviveu à crise em que Katar morreu em 2019.",
 "Guerra Rann–Thanagar: antecedentes|Crise Infinita|Dissolução","Katar Hol|Shiera Hall");
write("Adam Strange","Rann · O diplomata e a guerra",
 "Em 1967, Adam conseguiu evitar um incidente entre Rann e Thanagar. Em 1982, ajudou as colônias ameaçadas por Darkseid. Décadas de mediação não impediram a guerra de 2006, quando um sinal dos dois mundos voltou a mobilizá-lo com Valor.",
 "Guerra Rann–Thanagar: antecedentes|Grande Escuridão|Lightning Saga","Katar Hol|Shayera Hol|Darkseid");
