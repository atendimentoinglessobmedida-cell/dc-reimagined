import {biographies} from "./atlas";
import {type Biography} from "./villains";
export const histories:Record<string,Biography>={};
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
