// Cada bloco reúne trajetórias ligadas ao mesmo acontecimento.
// A ligação indica contexto histórico, inclusive antecedentes e consequências.
import type {Biography} from "./villains";
export const portraits:Record<string,Biography>={};
function chapter(theme:string,event:string,rows:Record<string,string>){
 for(const [name,story] of Object.entries(rows)){
  portraits[name]={theme,story,appearances:event.split("|"),connections:Object.keys(rows).filter(n=>n!==name)};
 }
}
chapter("Gotham · A família Wayne","Saga de Ra's al Ghul|Queda do Morcego|Sucessões",{
 "Talia":"A ruptura parcial com Ra’s em 1972 antecedeu a formação de outro ramo dos Wayne. O documento 08 situa em 1982 o nascimento de Damian, filho de Talia e Bruce. Em 2007, Damian herdou o posto deixado pelo irmão mais velho.",
 "Selina":"É pelo filho de Selina e Bruce que passa a primeira sucessão familiar do Batman. O nascimento de Bruce Jr. está proposto para 1968. Em 1993, ele derrotou Azrael depois da queda do pai. Em 2007, trocou o uniforme pela direção da empresa Wayne.",
 "Jean-Paul Valley":"A derrota de Bruce para Bane deu a Azrael uma breve passagem pelo manto do Batman. Bruce Jr. o derrotou e Jean-Paul voltou a atuar como Azrael. Entrou nos Renegados em 1993 e ainda figurava na formação de 2019. A baixa de 2023 permanece proposta."
});
chapter("Gotham · A rede de campo","Rei Arthur|War Games|Sucessões|Joker War",{
 "Cassandra Cain":"Em 1998, o treinamento com Oráculo levou Cassandra às ruas como Órfã. Em 2008, ingressou nos Renegados. Trabalhou também com as Aves de Rapina e, com a dissolução da divisão urbana, seguiu para a Corporação Batman. Stephanie foi a segunda Batgirl.",
 "Capuz Vermelho":"O agente entrou nos Renegados com Órfã em 2008. Depois de 2023, os dois seguiram para a Corporação Batman. David Zavimbe aparece como candidato à identidade civil. Jason Todd morreu em 1989, dezenove anos antes da entrada do agente.",
 "David Zavimbe":"Primeiro Batwing da sequência registrada no atlas, David deixou o caminho aberto para Luke Fox. Em 2007 seu nome apareceu entre os candidatos a Capuz Vermelho. O vínculo com essa máscara permanece em estudo.",
 "Luke Fox":"O segundo Batwing já aparece na sucessão registrada em 2007. O nome de Luke volta a surgir entre os agentes da Corporação Batman, organização criada por Bruce para atuar além das fronteiras de Gotham.",
 "Carrie Kelley":"Carrie assumiu Robin em 2025, anos depois de Damian deixar o posto para ser Batman. Como parceira dele, ganhou experiência ao lado da Corporação. Em 2026, sua formação prosseguiu nos Titãs sob orientação de Estelar e Mutano."
});
chapter("Gotham · Duas Batwomen","Novos vigilantes|Liga Europa|Crise Infinita",{
 "Kathy Kane":"A estreia de Kathy em 1961 antecedeu em quatro anos a de Barbara como Batgirl. A primeira Batwoman morreu em 1975. O nome ficou sem titular até a chegada de Kate em 2006.",
 "Kate Kane":"Trinta e um anos separam a morte de Kathy da entrada de Kate como Batwoman II. Em 2019, Kate participou dos Renegados independentes. Depois de Reino do Amanhã, passou a integrar a Corporação Batman."
});
chapter("Investigação · A linha do Questão","Novos vigilantes|Renegados|Aves de Rapina|Dissolução",{
 "Vic Sage":"Vic surgiu em 1961. Em 1966, juntou-se ao Besouro Azul e a Metamorfo na equipe urbana de Oliver e Dinah. Morreu em 2019, durante a ruptura das organizações internacionais. Renee Montoya assumiu o nome Questão.",
 "Renee Montoya":"A morte de Vic em 2019 colocou Renee entre os sucessores que precisaram atuar sem a antiga Liga. Foi a Questão dos Renegados independentes. Na redistribuição de 2024, seguiu para os Guardiões Globais.",
 "Helena Bertinelli":"Em 1981, a Caçadora participou da formação das Aves de Rapina. Em 2019, ainda atuava com a divisão urbana, ao lado de Olivia e Órfã. A baixa na batalha de 2023 e a sucessão por Helena Wayne permanecem propostas.",
 "Sombra da Noite":"Em 1975, integrou a embaixada de Paris. Seis anos depois, entrou nas Aves de Rapina com Oráculo, Dinah e Caçadora. Em 2019, seguia na equipe urbana. Uma transferência para o Batalhão aparece como hipótese no documento 12."
});
chapter("Família Kent · A vida civil","Robin III|Morte de Superman|New Krypton",{
 "Lois Lane":"O documento 08 propõe dois nascimentos para a família de Lois e Clark. Joel em 1962 e Kara em 1965. O primeiro seguiu a vida civil. A segunda estreou como Superwoman em 1990. A casa dos Kent também recebeu Christopher ainda criança.",
 "Joel Kent":"Joel é o filho de Lois e Clark que permaneceu civil. Sua irmã Kara passou a usar Superwoman. Na sucessão de Superman, o nome que seguiu o de Clark foi o de Conner, e Christopher assumiu depois da crise do Kansas.",
 "Jonathan Kent":"O documento 09 propõe 2004 para o nascimento de Jonathan e identifica Conner como pai. Essa versão substitui a hipótese anterior sobre Kara Kent. O parentesco continua em avaliação e não concede a Jonathan um posto na sucessão de Superman."
});
chapter("Queen e Harper · Arqueiros","Novos legados|Oráculo|Cry for Justice / Rise of Arsenal|Geração do amanhã",{
 "Roy Harper":"Roy conheceu Oliver em 1957. Como Speedy, fez parte da turma juvenil de 1964. Em 1976, já como Arsenal, ocupou o lugar de Oliver na Liga. A crise de 2007 atingiu a família, e sua filha Lian sobreviveu.",
 "Lian Harper":"O nascimento de Lian está situado em 1987 na proposta do documento 09. A filha de Roy sobreviveu à crise familiar de 2007. Cinco anos depois, apareceu como Red Arrow entre os contemporâneos de Nightstar.",
 "Connor Hawke":"Filho de Oliver, Connor assumiu o arco e a vaga na Liga após a aposentadoria do pai em 1995. Morreu em 2019. Seu nome pertence à história do Arqueiro Verde e se distingue do de Conner Kent, que morreria no Kansas.",
 "Dinah Drake":"A primeira Canário Negro estreou em 1944, ainda durante a guerra. Integrou a Sociedade e a Liga de 1960. Aposentou-se em 1965, passando o manto à filha, Dinah Lance. O documento 18 propõe sua morte em 1990.",
 "Olivia Queen":"Olivia sucedeu Dinah na carreira de Canário em 2011. Na formação de 2019, conciliou as missões dos Renegados com as Aves de Rapina. Entrou na Liga de 2024. A filiação a Oliver e Dinah continua identificada como proposta."
});
chapter("Titãs · O trabalho de formar sucessores","Nova geração|Justiça Jovem|Dissolução|Titãs renascem",{
 "Estelar":"Estelar entrou nos Titãs em 1974, com Ravena, Cyborg e Jason. Anos depois, orientou jovens com Mutano. Liderou a formação independente após 2019 e coordenou resgates quando a missão terminou. Em 2026, voltou à formação juvenil da Liga como mentora.",
 "Mutano":"A entrada de Mutano nos Titãs em 1970 coincidiu com a saída de parte da primeira turma. Décadas depois, ele e Estelar orientavam os novos integrantes. A dupla passou pelos resgates independentes e retomou a mentoria em 2026.",
 "Cyborg":"Em 1974, Cyborg chegou aos Titãs como aprendiz. Em 1997, estava do outro lado da formação, orientando a Justiça Jovem com Troia. Retornou aos Titãs independentes em 2019. Seu destino em 2023 segue como proposta.",
 "M'gann":"M’gann estreou em 2008, ano da morte do Marciano. Passou de Miss Marte a Lady Marte em 2014. Atuou na formação temporária dos Titãs e entrou na Liga de 2024 como titular da própria identidade.",
 "Don Allen":"O documento 08 situa em 1981 o nascimento proposto de Bart, filho de Don. Dezesseis anos depois, Bart entrou na formação da Justiça Jovem como Impulso. O parentesco registra uma geração contemporânea aos demais jovens."
});
chapter("Shazam · A família depois do Gulag","Reconstrução|Reino do Amanhã|Whiz",{
 "Billy Batson":"O Batalhão tentou usar Billy como instrumento de controle. Na batalha de 2023, ele rompeu a manipulação e impediu outra catástrofe. Sobreviveu e se tornou o mago Shazam. O novo papel permitiu a passagem do manto heroico a Freddy em 2024.",
 "Mary Bromfield":"Mary estreou como Lady Shazam em 1986 ao lado de Freddy. Os dois aparecem entre os integrantes do Batalhão. Quando Freddy assumiu o nome Shazam, Mary conservou o seu. Em 2026, o filho do casal passou a acompanhá-los como Whiz.",
 "Whiz":"A primeira atuação de Whiz está situada em 2026. Filho de Mary Bromfield e Freddy Freeman, atua como parceiro juvenil dos pais. O acervo ainda não lhe atribui nome civil nem ano de nascimento. Freddy permanece Shazam II."
});
chapter("Themyscira e Atlântida · Reinos em guerra","Guerra dos Deuses|Retorno de Diana|Ponto de Ignição|Aqualad III",{
 "Ártemis":"Depois da morte de Hipólita e da perda dos poderes de Diana em 1991, Ártemis assumiu Mulher-Maravilha. Diana retornou ao posto em 1994. Ártemis morreu em 2011, na guerra entre amazonas e atlantes.",
 "Kal Duran":"Em 2025, Jackson Hyde recebeu Kal Duran como aprendiz. Kal passou a atuar como Aqualad III. Jackson havia deixado essa função ao suceder Garth em 2011, catorze anos antes da chegada de Kal."
});
chapter("Besouro Azul · Três gerações","Expansão|Traição|Renegados|OMAC|A nova Liga",{
 "Dan Garret":"Dan Garret aparece entre os vigilantes de 1936. Sua trajetória como primeiro Besouro Azul continuou além da traição de 1951, em que morreu Dan Dyna-Mite. O segundo Besouro, Ted Kord, integrou a equipe urbana criada em 1966.",
 "Ted Kord":"O segundo Besouro Azul trabalhou com Questão e Metamorfo na primeira formação dos Renegados. Em 2005, morreu durante a crise de OMAC. Jaime Reyes assumiu o manto depois de Ted.",
 "Jaime Reyes":"Jaime assumiu Besouro Azul III em 2005. O documento 10 o situa na equipe brasileira durante a crise sul-americana de 2017. Dois anos depois, participou dos Titãs independentes. Em 2024, ganhou uma das doze vagas da Liga."
});
chapter("Fate · A passagem de uma identidade","Liga da Justiça|Zero Hora|Genesis|Crise Infinita|A nova Liga",{
 "Kent Nelson":"Kent ocupou uma das doze vagas da Sociedade de 1939 e participou da Liga de 1960. A primeira fase de Fate terminou antes da chegada de Hector. Kent e Hector morreram na mesma guerra interplanetária em 1994.",
 "Hector Hall":"Como segundo Fate, Hector aparece na embaixada europeia de 1975. Morreu em Zero Hora em 1994. Eric e Linda Strauss assumiram em conjunto, contando como uma única vaga na equipe.",
 "Eric Strauss":"Ao lado de Linda, Eric assumiu Fate III na equipe europeia depois de Zero Hora. A dupla ocupou uma só vaga. Eric morreu em 2006 na guerra entre Rann e Thanagar.",
 "Linda Strauss":"Linda compartilhou a terceira identidade de Fate com Eric na embaixada de Paris. A morte de Eric em 2006 encerrou a atuação conjunta. Os documentos não estabelecem a mesma morte para Linda.",
 "Khalid Nassour":"Khalid sucede a fase compartilhada de Eric e Linda. Em 2022, esteve na Liga de emergência. O nome de Fate permaneceu na formação de 2024, representado por Khalid ao lado de Christopher, Núbia e Damian."
});
chapter("Zatara · Uma tradição familiar","Destino — Giovanni Zatara|Genesis|Crise de Identidade|Geração do amanhã",{
 "Giovanni Zatara":"Giovanni foi um dos fundadores da Sociedade em 1939. Em 1983, morreu protegendo Zatanna. Décadas depois, o sobrenome voltou aos registros de novos heróis com a proposta de sucessão de Zachary.",
 "Zatanna":"Zatanna iniciou a carreira em 1964. Em 1997, investigou com Fate a perturbação provocada pela energia dos Novos Deuses. Deixou a Liga após a crise de 2004 e voltou na emergência de 2022. O documento 12 registra sua retirada do campo.",
 "Zachary Zatara":"O documento 09 situa o nascimento de Zachary em 1990. Sobrinho de Zatanna, apareceu entre os jovens de 2012. A proposta de dar a ele o segundo posto de Zatara conserva o intervalo desde a morte de Giovanni."
});
chapter("Liga Brasil · Da embaixada aos resgates","Liga Brasil|Invasão|Geração do amanhã|Dissolução",{
 "Fogo":"Fogo integrou a formação brasileira de 1977. Quarenta anos depois, permaneceu no núcleo que enfrentou a crise sul-americana. Com o fechamento das embaixadas em 2019, passou aos Guardiões Globais.",
 "Jefferson Pierce":"Jefferson, o Raio Negro, transferiu-se para a Liga Brasil em 1977. Entre os heróis da geração seguinte está sua filha Anissa, que já atuava como Thunder quando os descendentes de 2012 ganharam destaque.",
 "Anissa Pierce":"Filha de Jefferson Pierce, Anissa tem nascimento proposto em 1979. Já atuava como Thunder em 2012, quando os registros da nova geração passaram a mencionar também Jennifer Pierce como Lightning.",
 "Patrick O’Brian":"O documento 04 corrige o nascimento de Patrick para 1920. O Homem-Borracha atuou no pós-guerra, integrou os Combatentes e ajudou a fundar a Liga Brasil em 1977. Morreu na Invasão de 1988.",
 "Luke O’Brian":"Luke, filho de Patrick, nasceu em 1980 segundo o documento 09. Tinha cerca de oito anos quando o pai morreu. Em 2012, apareceu como Offspring, identidade que manteve na passagem pela formação brasileira.",
 "El Dorado":"Em 1977, El Dorado foi um dos oito integrantes fundadores da Liga Brasil. Em 2017, a exploração daemonita provocou uma crise sul-americana. El Dorado morreu no confronto que também afastou Vulcão Negro da atividade com poderes.",
 "Vulcão Negro":"Vulcão Negro entrou na formação brasileira em 1977. Durante a crise regional de 2017, perdeu os poderes. O registro distingue sua saída da morte de El Dorado no mesmo conflito."
});

chapter("WildStorm · A missão Team 7","International Operations|Team 7|Objective Hell|Gen13 e DV8",{
 "John Lynch":"Em 1978, Lynch e Miles Craven desenvolveram o Gen12. Dois anos depois, Lynch esteve entre os agentes expostos ao fator Gen. Em 2002, denunciou a organização e ajudou cinco jovens a escapar. No ano seguinte, participou da infiltração da rede de Tao.",
 "Michael Cray":"A exposição de 1980 atingiu Cray durante a missão Team 7. Em 1982, ele rompeu com International Operations e se tornou Deathblow. Treze anos depois, interveio na disputa de Helspont e Defile pela tecnologia alienígena.",
 "Marc Slayton":"Slayton passou pela exposição ao fator Gen em 1980. Depois da ruptura com a agência, adotou Backlash. Participou do conflito de 1995 e aparece na formação de WildC.A.T.s sob a Authority em 2025.",
 "Jackson Dane":"Após a missão Team 7, Dane voltou a comandar agentes em 1987. À frente de Wetworks reuniu Grail, Mother One, Pilgrim, Jester, Dozer e Crossbones para enfrentar facções vampíricas.",
 "Cole Cash":"Cole integrou a missão de 1980 que expôs oito agentes ao fator Gen. A ruptura dos sobreviventes com a agência veio em 1982. Em 2001, a investigação de International Operations já alcançava a geração seguinte.",
 "Alex Fairchild":"Alex figura na lista de agentes expostos em 1980. Vinte e um anos depois, o sobrenome Fairchild reapareceu no levantamento de descendentes conduzido pela agência, dessa vez no registro de Caitlin.",
 "Stephen Callahan":"Callahan participou da missão de 1980 ao lado de Lynch, Cray e Slayton. O registro preserva sua participação na exposição ao fator Gen. As carreiras de Deathblow e Backlash, iniciadas depois da ruptura, pertencem aos dois companheiros.",
 "Philip Chang":"O nome de Philip está entre os oito agentes da missão Team 7. Em 2001, Percival Chang apareceu na busca da agência pelos descendentes da missão. São pessoas de gerações distintas."
});
chapter("WildStorm · A primeira frente","Guerra secreta kherubim|WildC.A.T.s|Khera|WildStorm Rising",{
 "Jacob Marlowe":"Em 1981, Marlowe reuniu combatentes de origens distintas para enfrentar Helspont. Zealot e Majestic conheciam a guerra contra os daemonitas desde 1943. O grupo que Marlowe reuniu reapareceria no conflito de 1995.",
 "Zealot":"Em 1943, Zealot e Majestic já enfrentavam daemonitas. Em 1981, ela se juntou à equipe organizada por Jacob Marlowe. Voltou a confrontar a sociedade kherubim em 1992 e aparece nos WildC.A.T.s reorganizados em 2025.",
 "Majestic":"A guerra clandestina de 1943 colocou Majestic ao lado de Zealot. Em 1992, os dois e Savant confrontaram a sociedade de Khera. A nova estrutura governamental de 2025 o situa no núcleo da Authority sob Jackson King.",
 "Savant":"Enquanto Majestic e Zealot combatiam em 1943, Savant investigava artefatos. Em 1992, participou do confronto em Khera. A formação de 2025 a reúne novamente com Zealot na divisão WildC.A.T.s.",
 "Voodoo":"Jacob Marlowe reuniu Voodoo e os primeiros WildC.A.T.s em 1981. Em 1992, ela investigou a própria herança híbrida. Morreu no conflito entre kherubim e daemonitas de 2014, ao lado de Winter e Pike.",
 "Spartan":"Spartan estava na formação convocada contra Helspont em 1981. A crise regional de 2010 encerrou sua trajetória com a destruição registrada em World’s End. Seu nome fica fora da equipe reorganizada em 2025.",
 "Grifter":"Da formação de 1981 contra Helspont, Grifter passou a uma operação de infiltração em 2003. Participou de Sleeper, quando Holden Carver penetrou a rede de Tao. A baixa de Grifter em 2023 aparece entre as propostas do documento 12.",
 "Maul":"Maul integrou os primeiros WildC.A.T.s. O documento 11 volta a situá-lo na militarização das equipes em torno do Batalhão. Sua morte em Reino do Amanhã permanece proposta no documento 12.",
 "Warblade":"A primeira missão registrada de Warblade reúne o grupo de Jacob Marlowe contra Helspont. A revisão do documento 12 mantém sua possível morte na batalha de 2023 entre os destinos que aguardam confirmação.",
 "Void":"Em 1981, Void integrou o grupo de Marlowe. Em 2025, seu nome aparece na direção operacional da Authority ao lado de Majestic, Ladytron, Engenheira e Hawksmoor, sob supervisão de Jackson King."
});
chapter("WildStorm · O comando orbital","Stormwatch|Stormwatch — recrutas|Final Orbit|Authority",{
 "Jackson King":"Em 1998, investigou o programa de Bendix. Sobreviveu ao desastre de SkyWatch em 2008, ao lado de Flint e Synergy. Em 2025, King passou a supervisionar a Authority, com Stormwatch e WildC.A.T.s como divisões.",
 "Synergy":"Em 1993, coordenou uma nova turma de Stormwatch com Flint, Swift, Nautika, Sunburst, Prism e Union. Em 2008, escapou da destruição de SkyWatch. Morreu durante a catástrofe regional de 2010.",
 "Flint":"A formação coordenada por Synergy em 1993 levou Flint à operação orbital. Em 2008, ela sobreviveu ao desastre de SkyWatch. Na redistribuição de 2019, seu nome aparece na estrutura internacional dos Guardiões.",
 "Swift":"Recrutada para Stormwatch em 1993, Swift integrou a unidade clandestina de Jenny Sparks e Jack Hawksmoor três anos depois. A formação posterior dos Guardiões Globais a situa na estrutura da ONU.",
 "Union":"A integração em Stormwatch ocorreu na turma de 1993. Em 1995, Union interveio no conflito entre Helspont e Defile. Na reorganização de 2025, aparece na divisão orbital da Authority.",
 "Winter":"Integrante da primeira formação orbital de 1986, Winter sobreviveu até a guerra de 2014. O documento 16 situa sua morte em Fire from Heaven, ao lado de Voodoo e Pike.",
 "Nautika":"Nautika pertence à turma de 1993 coordenada por Synergy. Seu nome volta a aparecer na formação de Stormwatch em 2025, ao lado de Prism e Union. O intervalo não estabelece serviço ininterrupto.",
 "Prism":"Prism ingressou na turma de 1993, depois da formação fundadora. Em 2025, voltou a constar entre os integrantes da divisão Stormwatch sob a Authority.",
 "Sunburst (WildStorm)":"Synergy coordenou o ingresso deste Sunburst na turma orbital de 1993. O documento 14 separa expressamente essa pessoa do Sunburst japonês do catálogo internacional."
});
chapter("WildStorm · O ciclo das Jennys","Jenny Sparks|Stormwatch Black|Jenny Quantum|Fire from Heaven",{
 "Jenny Sparks":"A entidade elétrica nasceu em 1900. Em 1996, entrou na unidade Stormwatch Black com Swift e Hawksmoor. Seu ciclo terminou em 2000. A guerra de 2014 ocorreu quatorze anos depois de sua morte.",
 "Jenny Quantum":"O nascimento de Jenny Quantum coincidiu com o fim do ciclo de Jenny Sparks em 2000. As duas identidades pertencem a gerações sucessivas da mesma história. O documento 16 fixa esse ponto de passagem.",
 "Jack Hawksmoor":"Em 1996, Hawksmoor integrava a unidade clandestina de Stormwatch. Depois da experiência ao lado de Swift e Jenny Sparks, reaparece entre os integrantes supervisionados por Jackson King na Authority de 2025."
});
chapter("WildStorm · O programa de Bendix","Stormwatch Zero|Coup d’État|Reino do Amanhã|Authority",{
 "Apollo":"Apollo e Midnighter sobreviveram ao programa de Bendix investigado por Jackson King em 1998. O documento 16 confirma a morte de Apollo em Reino do Amanhã. A formação permanente de 2025 começa sem ele.",
 "Midnighter":"A sobrevivência de Midnighter e Apollo ao programa de 1998 antecedeu a crise do governo em 2004. A reorganização de 2024 encaminhou Midnighter aos Guardiões Globais. Midnight e os três Meia-Noite seguem carreiras distintas.",
 "Engenheira":"Angela Spica sucedeu a primeira Engenheira em 1997. Em 2019, aparece entre as transferências para os Guardiões Globais. A formação proposta para 2025 a coloca na Authority, com saída da estrutura anterior."
});
chapter("Gen13 · A fuga do laboratório","Gen-Active|Gen13 e DV8|Authority",{
 "Fairchild":"Caitlin Fairchild aparece na lista de jovens rastreados em 2001. Com a ajuda de Lynch, escapou no ano seguinte. A trajetória passou pela formação juvenil e pela Liga Brasil. A formação de referência posterior inclui Fairchild nos Guardiões Globais.",
 "Grunge":"Grunge estava entre os cinco jovens que escaparam em 2002. Depois do período de formação juvenil, passou pela redistribuição das equipes. Em 2025, aparece com Freefall na formação de WildC.A.T.s.",
 "Freefall":"Freefall deixou o programa com Fairchild, Grunge, Rainmaker e Burnout. A transferência para a Justiça Jovem ocorreu durante a dispersão gradual dos sobreviventes. Em 2025, Freefall integra os WildC.A.T.s sob a Authority.",
 "Rainmaker":"Sarah Rainmaker foi rastreada em 2001. Escapou do programa em 2002 e passou pela formação juvenil. A lista de referência dos Guardiões Globais inclui Rainmaker e Fairchild.",
 "Burnout":"Entre os cinco sobreviventes da fuga de 2002, Burnout passou do laboratório à formação juvenil. Gen13 designa o experimento de origem. Cada sobrevivente seguiu uma carreira própria."
});
chapter("Planetary · A investigação dos Four","Planetary|Divine Right",{
 "Elijah Snow":"Em 1999, Snow reuniu evidências com Jakita Wagner e Drummer sobre as atividades dos Four. A investigação identificou Randall Dowling, Kim Süskind, William Leather e Jacob Greene.",
 "Jakita Wagner":"A atuação de Jakita com Planetary está documentada em 1999. Ela participou com Snow e Drummer da investigação dos quatro agentes que formavam os Four.",
 "Drummer":"O terceiro integrante do núcleo investigador de Planetary aparece com Elijah Snow e Jakita Wagner em 1999. O caso dos Four permanece a operação nominalmente registrada da equipe.",
 "Max Faraday":"Em 2006, Max e a irmã Jenny descobriram o código da Criação. A história de Divine Right preserva a sequência dos acontecimentos anteriores à descoberta.",
 "Jenny Faraday":"Jenny participou da descoberta do código da Criação ao lado do irmão Max em 2006. A ligação familiar distingue Jenny Faraday de Jenny Sparks e Jenny Quantum, associadas à passagem do século."
});
chapter("Resgate e inteligência · 1940","Sete Soldados|All-Star Squadron",{
 "Wing":"A colaboração com os primeiros vigilantes antecedeu a operação dos Sete Soldados. Wing regressou da missão de 1940. Quatro anos depois, voltou ao campo sob o comando de Hipólita e morreu protegendo civis.",
 "Spider":"O vigilante britânico aparece com Clock entre os primeiros agentes europeus. Em 1940, ambos participaram da missão de Lee Travis. Em 1942, Spider voltou ao campo na Força-Tarefa X de Rick Flag.",
 "Clock":"A cronologia ampliada situa sua atividade inicial na Irlanda em 1930. Participou da missão dos Sete Soldados e se aposentou quando ela terminou. O documento 18 propõe 1970 como ano de sua morte.",
 "Face":"A revisão ampliada registra sua estreia em 1931. Face participou do resgate de 1940 com os Sete Soldados. Sobreviveu à operação, mas a revisão de guerra registra sua morte no ano seguinte.",
 "Miss Fury":"A vigilante britânica integrou o grupo de inteligência de Lee Travis e a operação de proteção civil de Hipólita. A revisão do documento 02 situa sua aposentadoria depois do trabalho com a rede internacional."
});
chapter("Combatentes · As primeiras vagas","Combatentes da Liberdade|Fim da guerra|Aliança da Justiça",{
 "Tio Sam":"Em 1941, representava os Combatentes enquanto o Sargento Aço dirigia as operações. Permaneceu na formação reduzida de 1945 e na lista de 1956, durante a suspensão da Sociedade.",
 "Tex Thomson":"Tex passou de Senhor América a Americommando. Sob o segundo nome, entrou nos Combatentes em 1941. Participou da missão All-Star Squadron e morreu em operação em 1945, antes do fim da guerra.",
 "Spy Smasher":"Integrou a primeira formação dos Combatentes. Em 1944, ficou sob as ordens de Hipólita na missão All-Star Squadron. A relação final de combatentes no encerramento da guerra já não incluía seu nome.",
 "Bulletman":"Em 1941, entrou nos Combatentes com Bulletgirl. Ambos permaneceram no quadro depois da vitória aliada. Em 1948, um acidente durante um resgate encerrou a vida de Bulletman.",
 "Bulletgirl":"Sobreviveu à guerra e atravessou a transição dos Combatentes para o trabalho de paz. Em 1948, depois da morte de Bulletman em um resgate, encerrou a carreira.",
 "Guardião":"Em 1941, integrou a equipe de Tio Sam e do Sargento Aço. A missão de proteção civil de 1944 reuniu Guardião e Hipólita. Seu nome permanece entre os dez Combatentes da formação final de 1945.",
 "Robotman I":"Na formação inaugural, Robotman atuou ao lado de Guardião e dos dois Bullet. Continuou em serviço depois da guerra. O documento 03 registra sua morte em serviço em 1955.",
 "Comandante Aço":"Hank Heywood surgiu em 1944. Na relação final da guerra, o Comandante Aço e o Sargento Aço ocupavam vagas diferentes. Ambos continuaram nos Combatentes em 1956."
});
chapter("Projeto M · Da pesquisa ao resgate","Projeto M|Comando das Criaturas",{
 "Mazursky":"Em 1942, integrou o Projeto M com Robert Crane, Roy Lincoln, Matthew Shrieve e o Sargento Aço. O registro situa essa colaboração antes da operação de resgate dirigida por Shrieve no ano seguinte.",
 "Robert Crane":"O documento 02 vincula Crane ao Projeto M em 1942. A missão reuniu participantes de formações diferentes. A lista nominal de 1943 registra outra equipe na operação de contenção.",
 "Matthew Shrieve":"Participou do Projeto M em 1942 e assumiu o comando da missão do Comando das Criaturas em 1943. Voltou da operação com uma baixa na equipe, Vincent Velcoro.",
 "Warren Griffith":"A missão de 1943 colocou Griffith sob o comando de Shrieve. Ele integrou o grupo de seis participantes enviado para resgate e contenção. O comando foi encerrado ao fim da operação.",
 "Vincent Velcoro":"Velcoro partiu com os cinco companheiros da missão de 1943. Morreu durante a operação de resgate e contenção. É a baixa nominal registrada para o Comando das Criaturas.",
 "Elliot Taylor":"Taylor participou da missão de 1943 ao lado de Griffith, Velcoro, Myrna Rhodes e G.I. Robot. O encerramento da operação sob Shrieve também encerrou aquela formação.",
 "Myrna Rhodes":"O nome de Myrna aparece no registro da operação de contenção de 1943. Sob Shrieve, participou da missão em que morreu Vincent Velcoro. O arquivo não lhe atribui uma transferência permanente.",
 "G.I. Robot":"A lista de 1943 inclui G.I. Robot entre os seis participantes da operação conduzida por Shrieve. Seu registro fica separado da cadeira ocupada por Robotman I nos Combatentes."
});
chapter("A frente de proteção civil","All-Star Squadron|Fim da guerra",{
 "Woman in Red":"A revisão do elenco situa sua estreia na França em 1935. Participou da missão de Hipólita em 1944 e da cooperação internacional. Essa última operação figura no registro de sua morte.",
 "Sir Justin":"Estreou em 1943 como homem de sua própria época. No ano seguinte, Hipólita o convocou para proteger civis ao lado de Wing, Miss Fury e integrantes dos Combatentes.",
 "Liberator":"O francês surgiu no contingente internacional de 1942. Morreu em 1944 na missão de proteção civil de Hipólita. A proposta de um sucessor francês em 1957 preserva essa morte.",
 "Captain Battle":"O combatente britânico apareceu em 1942. Dois anos depois, morreu na operação All-Star Squadron com Wing e Liberator. O ingresso juvenil proposto para Captain Battle Jr. pertence ao pós-guerra."
});
chapter("As origens da cooperação internacional","Guardiões Globais|Crise Cósmica",{
 "Blackhawk":"O piloto polonês Janos Prohaska atuou na guerra a partir de 1943. Em 1962, a ONU o escolheu para conduzir a primeira formação dos Guardiões Globais, quase vinte anos depois de sua estreia.",
 "Green Turtle":"O representante chinês aparece na expansão internacional de 1942. Participou do socorro de 1948 e integrou os Guardiões em 1962. Sua identidade civil permanece reservada.",
 "Flame":"Gaurav Prasad, da Índia, aparece nos registros de 1936. Participou da fundação dos Guardiões Globais. A morte registrada para Flame em 1985 exige distinguir a identidade civil antes de aceitar a sucessão proposta para 1970.",
 "Daredevil":"Bart Hill estreou como representante australiano em 1940. Participou do socorro internacional de 1948. Na formação de 1962, dividiu a representação australiana com William Taylor.",
 "André Chavard":"O Mosqueteiro francês iniciou a carreira em 1943. Entrou nos Guardiões Globais em 1962 e deixou a atividade em 1964. A embaixada de Paris, aberta em 1975, recebeu outro Mosqueteiro.",
 "William Taylor":"O australiano começou como Ranger independente em 1946. A adesão à equipe de Blackhawk veio em 1962. O documento 04 propõe sua aposentadoria em 1968 e a morte em 1995.",
 "Giovanni Rossi":"O Legionário italiano estreou em 1950. Doze anos depois, integrou a primeira equipe da ONU. O documento 04 encerra sua carreira em 1970 e situa sua morte em 1998.",
 "Bushmaster":"Bernal Rojas integrou a primeira formação da ONU como representante venezuelano. O registro da Crise de 1985 o inclui entre os mortos da emergência cósmica."
});
chapter("Sociedade e Combatentes · O pós-guerra","Pós-guerra|Suspensão|Segunda era",{
 "Johnny Chambers":"Johnny Quick entrou nos Combatentes em 1949, segundo a revisão 04. A filiação à Sociedade foi descartada. O documento 18 situa sua morte em serviço em 1973.",
 "Libby Lawrence":"Liberty Belle estreou em 1949 e entrou na Sociedade depois que Rex Tyler se aposentou. Seu nome continuava na formação suspensa de 1956. A morte em 1979 é uma proposta editorial.",
 "Rex Tyler":"O primeiro Homem-Hora surgiu em 1938 e ajudou a fundar a Sociedade. A aposentadoria de 1950 abriu a vaga de Liberty Belle. Rex Stewart pertence à geração de Warhawk e tem outra história.",
 "Richard Occult":"As investigações sobrenaturais com Rose Psychic antecederam a entrada na Sociedade em 1939. Richard deixou a atividade em 1943. Charles M. McNider ocupou sua vaga.",
 "Amazing-Man":"Will Everett aparece na revisão da guerra em 1943. A perda do anel de Alan Scott em 1952 abriu uma vaga para ele. Amazing-Man permaneceu na formação suspensa da Sociedade em 1956.",
 "Slam Bradley":"A morte de Raven em 1940 coincide com o afastamento de Slam das missões de maior risco. O registro consolidado propõe uma morte natural em 1972.",
 "Santiago Vargas":"O primeiro El Gaucho começou na Argentina em 1940 e se aposentou em 1958. A carreira independente terminou antes da fundação da equipe da ONU em 1962.",
 "Manhunter":"Paul Kirk aparece entre as estreias de 1940. Entrou nos Combatentes quando o Homem-Boneco se aposentou. Sua saída em 1957 coincidiu com o início da segunda era heroica."
});
chapter("Aliança · Comando e inteligência","Aliança da Justiça|Xeque-Mate|Esquadrão Suicida|The Janus Directive",{
 "Rick Flag Sr.":"Em 1942, comandou a missão Força-Tarefa X. Quando os Combatentes se tornaram Aliança em 1963, assumiu a estrutura permanente do Esquadrão. A formação de 1987 pertence à etapa de Flag Jr.",
 "Flag Jr.":"Waller o reuniu ao Esquadrão em 1987. Em 1989, Flag investigou a infiltração de Kobra. Dez anos mais tarde, o comando operacional da Aliança passou a ele depois da crise envolvendo Waller.",
 "Harry Stein":"A formação de Xeque-Mate em 1972 reuniu Stein, Faraday, Waller e o Sargento Aço. A divisão nasceu dentro da estrutura governamental formada pela Aliança da Justiça.",
 "King Faraday":"King aparece em Xeque-Mate desde 1972. Seu sobrenome também surge em Divine Right, mas o arquivo estabelece o parentesco apenas entre Max e Jenny Faraday.",
 "Pistoleiro":"Waller reuniu o Pistoleiro ao Esquadrão em 1987. A batalha de 2023 volta a mencionar seu nome entre as possíveis baixas. O documento 12 mantém seu destino em revisão.",
 "Bumerangue":"Entrou na equipe de Waller em 1987. A crise de 2019 aparece no documento 10 como o fim da carreira do Capitão Bumerangue, entre as baixas daquele ano.",
 "Vertigo":"Vertigo participou da formação de 1987, ao lado de Magia e Plastique. O quadro de 1988 ainda registra sua presença no Esquadrão durante a crise da Invasão.",
 "Magia":"Magia integrou a convocação de Amanda Waller em 1987. No ano seguinte, seu nome continuou na formação liderada por Flag Jr. durante a Invasão.",
 "Plastique":"Em 1987, Waller a reuniu a uma equipe que incluía Multiplex. O documento 08 situa a morte dos dois durante a Invasão do ano seguinte.",
 "Nevasca":"Nevasca participou da equipe de 1987 e voltou a figurar no quadro do Esquadrão em 1988. A formação desse ano já refletia as perdas sofridas durante a Invasão.",
 "Multiplex":"O recrutamento de 1987 colocou Multiplex sob a direção de Waller. O documento 08 registra sua morte em 1988, durante a ofensiva dos Dominadores e seus aliados."
});
chapter("As embaixadas · Europa","Liga Europa|Invasão|Dissolução",{
 "Godiva":"A carreira de Godiva na Liga Europa começou na formação de Paris em 1975. Treze anos depois, ela e Beth Chapel morreram na Invasão. O catálogo internacional conserva a participação histórica de Godiva.",
 "Cavaleiro II":"O segundo Cavaleiro integrou o núcleo europeu de 1975. A relação da Invasão de 1988 ainda o coloca ao lado do Capitão Átomo e de Beth Chapel. Percy Sheldrake, seu predecessor, morreu em 1960.",
 "Mosqueteiro II":"Luc Laurent já ocupava o posto na inauguração da embaixada de Paris. André Chavard, primeiro Mosqueteiro, havia se aposentado em 1964. O segundo aparece também nas escalações europeias dos anos 1990.",
 "Homem-Animal":"Em 1975, ajudou a formar a Liga Europa. Permaneceu na estrutura europeia durante a passagem para o novo século. O documento 10 situa sua morte na crise de 2019.",
 "Jesse Quick":"A relação europeia de 1988 inclui Jesse com Beth e o Mosqueteiro II. Voltou a figurar nas listas dos anos 1990 e passou aos Guardiões Globais com o encerramento das embaixadas."
});
chapter("As embaixadas · África","Liga África|Crise Cósmica|Dissolução",{
 "Vixen":"Em 1978, Vixen participou da formação africana. Transferiu-se aos Guardiões Globais em 2019. Em 2024, assumiu uma das doze vagas da nova Liga.",
 "Amazing-Man II":"O segundo titular integrou a Liga África de 1978. A Crise Cósmica de 1985 encerrou sua carreira. O terceiro Amazing-Man figura mais tarde na relação dos Guardiões.",
 "Impala":"Na formação africana de 1978, Impala trabalhou com Vixen, Isis e Freedom Beast. Morreu na Crise Cósmica de 1985, sete anos depois da criação da embaixada.",
 "Doutor Névoa":"A embaixada africana contou com o Doutor Névoa na formação de 1978. O documento 10 registra sua morte em 2019, ano em que a crise internacional pôs fim às embaixadas.",
 "Senhor Incrível II":"O segundo Senhor Incrível integrou a Liga África. Em 2000, trabalhou com Oráculo para impedir o colapso orbital causado por Solaris. Em 2019, passou aos Guardiões Globais.",
 "Freedom Beast":"Freedom Beast aparece na primeira formação da Liga África com Vixen e o Tigre de Bronze. A atividade institucional da embaixada terminou em 2019. A relação de 1978 não fixa uma data individual de saída.",
 "Isis":"O primeiro quadro da Liga África reuniu oito integrantes, entre eles Isis e o Doutor Névoa. O vínculo documentado pertence à expansão regional da Liga iniciada na década de 1970.",
 "Tigre de Bronze":"O Tigre de Bronze passou pela formação africana de 1978 e pelo comando do Esquadrão em 1999. O documento 12 situa sua transferência para os Guardiões Globais depois de Reino do Amanhã."
});
chapter("As embaixadas · China","Liga China|Crise Cósmica|Rei Arthur",{
 "Médico Perfeito":"Em 1979, integrou a primeira formação da Liga China. Seu registro pertence ao período em que a Liga estabeleceu núcleos regionais depois das experiências de Paris, Brasil e África.",
 "General de Ferro":"August General in Iron integra a lista de fundadores da embaixada chinesa em 1979. A baixa em 2023 e a atribuição do manto a um segundo titular em 2025 seguem em avaliação.",
 "Arqueiro Celestial":"O quadro de 1979 coloca o Arqueiro Celestial na embaixada chinesa. A identidade pertence ao elenco regional e segue separada da linha de sucessão de Oliver Queen.",
 "Senhor do Trovão":"Thunderlord é o nome internacional do integrante da formação chinesa de 1979. A Crise de 1985 o inclui entre os mortos. Sua trajetória termina antes da reconstrução das embaixadas.",
 "Jade":"Jade participou da primeira formação da Liga China em 1979 ao lado do Senhor do Trovão e de Judomaster II. Esse vínculo corresponde à fase de expansão das embaixadas.",
 "Judomaster II":"O segundo Judomaster integrou a formação chinesa. Em 2021, aparece entre os integrantes do Batalhão que Magog passou a comandar, depois da dissolução das equipes regionais.",
 "Samurai":"Samurai aparece no núcleo chinês de 1979 com Sol Nascente. O cadastro o situa na era das embaixadas, separado das figuras históricas do Japão feudal.",
 "Sol Nascente":"Rising Sun aparece como Sol Nascente na formação de 1979. O documento 10 registra sua possível morte em 2023 como proposta. O nome permanece distinto do japonês Sunburst.",
 "Grace Choi":"Em 1998, quando Ryan Choi se transferiu para a Liga central, Grace ingressou na embaixada chinesa. Em 2019, seguiu para os Guardiões Globais. O sobrenome compartilhado não estabelece parentesco."
});
chapter("Titãs · A turma de 2026","Titãs renascem",{
 "Terry McGinnis":"Terry treina com Estelar e Mutano na turma de 2026. A proposta de nascimento em 2009 o coloca aos dezessete anos nesse período. A sucessão de Batman é uma hipótese futura, condicionada à saída de Damian.",
 "Kai-Ro":"O nascimento proposto em 2011 coloca Kai-Ro entre os mais jovens da turma. Em 2026, treina com os Titãs enquanto Jo recebe o setor 2814. Um possível mandato de Lanterna pertence ao futuro.",
 "Max Gibson":"A geração de Max nasceu depois da guerra de Rann e Thanagar. A proposta situa seu nascimento em 2008. Em 2026, integra a turma que Estelar e Mutano recebem na divisão juvenil da Liga.",
 "Micron":"Micron aparece nos resgates de 2021 com Gear e Mareena. Cinco anos depois, passa a integrar a formação orientada por Estelar e Mutano. A cronologia propõe 2007 para seu nascimento.",
 "Mareena":"A atuação nos resgates de 2021 antecede a entrada nos Titãs. Em 2026, Mareena integra a equipe juvenil. A identidade de Aquagirl continua como possibilidade de sucessão futura.",
 "Warhawk":"Rex Stewart participou dos resgates de 2021 e entrou nos Titãs em 2026. O documento 10 propõe John Stewart e Shayera Hol como pais. O primeiro Homem-Hora, Rex Tyler, pertence à geração de 1939.",
 "Gear":"Em 2021, Gear trabalhou nos resgates com Super Choque e outros jovens. O documento 10 propõe 2007 como ano de nascimento. Em 2026, integra o programa juvenil da Liga.",
 "Zeta":"O androide Zeta entrou na formação de 2026 com Max, Terry, Kai-Ro e os demais jovens. O registro o identifica pela natureza artificial e mantém em aberto o ano de ativação."
});
chapter("O laboratório de Cadmus","Cadmus|Batalhão da Justiça|Reino do Amanhã",{
 "Long Shadow":"Long Shadow denunciou os experimentos dos quais ele próprio havia participado em 2015. A dissolução das estruturas regionais levou parte dos heróis à ONU. O documento 11 situa Long Shadow nos Guardiões Globais.",
 "Wind Dragon":"Wind Dragon aparece em 2015 na turma de Cadmus conhecida como Ultimen. A denúncia de Long Shadow tornou pública a origem experimental do grupo.",
 "Juice":"Entre os jovens de Cadmus identificados em 2015, Juice divide a origem experimental com Wind Dragon e Shifter. O documento 17 confirma essa procedência sem lhe atribuir o comando do grupo.",
 "Shifter":"Integrante da geração dos Ultimen, Shifter aparece no levantamento dos experimentos revelados em 2015. A última referência nominal de origem é a revisão do documento 17.",
 "Downpour":"Downpour integra a lista dos Ultimen submetidos aos experimentos de Cadmus. A denúncia feita em 2015 por Long Shadow liga os cinco integrantes à mesma instituição.",
 "Galatea":"Cadmus produziu Galatea como clone distinto de Kara. Em 2021, ela aparece na formação do Batalhão. Sua possível morte na batalha de 2023 permanece como proposta do documento 12."
});
chapter("Reino do Amanhã · O Batalhão","Magog|Kansas|Reino do Amanhã",{
 "Alloy":"Alloy integrou o Batalhão de Magog em 2021. No desastre do Kansas, sobreviveu à explosão que matou Tim Zanetti. O documento 12 distingue seu destino do de Conner, morto durante o resgate.",
 "Pacificador II":"O segundo Pacificador serviu na força comandada por Magog em 2021. A presença de seu nome na formação antecede o desastre do Kansas. O registro do Batalhão não lhe atribui uma baixa confirmada."
});
chapter("A geração do Aço","Morte de Superman|Reino do Amanhã",{
 "John Henry Irons":"A revisão 04 situa seu nascimento em 1970. John apareceu como Aço em 1992, após o combate de Kal-El com Doomsday. Em 2022, esteve na Liga de emergência. A morte em 2023 continua proposta.",
 "Natasha Irons":"A proposta de 2024 reserva a Natasha o segundo posto de Aço. A sucessão depende do encerramento da carreira de John Henry Irons. O documento 12 ainda trata o destino dele como hipótese."
});
chapter("Uma vaga compartilhada · Nuclear","Nova geração|Reino do Amanhã",{
 "Ronnie Raymond":"Ronnie integra a primeira identidade de Nuclear com Martin Stein. A Aliança contou com Nuclear na década de 1970 e o Batalhão o mobilizou durante a crise posterior. A baixa de 2023 aguarda confirmação.",
 "Martin Stein":"Martin ocupa com Ronnie a primeira posição da sucessão Nuclear. O documento 11 distingue os dois participantes da identidade compartilhada. A revisão seguinte mantém o desfecho da batalha como proposta.",
 "Jason Rusch":"O documento 12 propõe Jason como segundo Nuclear em 2024. Enquanto a saída da dupla anterior não for confirmada, o registro indica candidatura e evita atribuir dois titulares simultâneos."
});
chapter("Tempo e tecnologia · Legados contemporâneos","Reconstrução|Reino do Amanhã",{
 "Michael Jon Carter":"O Gladiador Dourado estreou em 1986 com recursos de sua própria época. Participou da Liga de emergência em 2022. A morte em 2023 permanece uma hipótese da revisão 12.",
 "Daniel Carter":"A proposta de sucessão situa Daniel em 2026, depois de Michael Jon Carter. Sua candidatura é contemporânea à Era Absoluta e depende da saída do primeiro Gladiador Dourado."
});
chapter("Os novos postos de Gotham","Queda do Morcego|Dissolução|Reino do Amanhã",{
 "Helena Wayne":"O documento 12 propõe Helena como filha de Bruce Jr. e possível Caçadora II em 2025. A passagem exige resolver primeiro a situação de Helena Bertinelli. A filiação e a estreia continuam em avaliação.",
 "Michael Lane":"A proposta para 2025 coloca Michael depois de Jean-Paul Valley na linha de Azrael. A formação de 2019 ainda registra o primeiro titular nos Renegados. O destino de Jean-Paul em 2023 permanece em revisão."
});
chapter("A noite de 2009","Noite Mais Densa|Brightest Day",{
 "Yolanda":"A segunda Pantera integrou a Liga Brasil em 1977. Morreu durante a Noite Mais Densa em 2009. A equipe passou por nova formação com Tom como terceiro titular.",
 "Tom":"A morte de Yolanda em 2009 permitiu a passagem do legado de Pantera a Tom. O terceiro titular aparece no Brasil durante a crise de 2017, ao lado de Fogo e Jaime.",
 "Rick Tyler":"Rick sucedeu Rex Tyler como Homem-Hora. O segundo titular morreu durante a Noite Mais Densa em 2009. A reconstrução do ano seguinte preservou sua morte e a sucessão de Matthew.",
 "Matthew Tyler":"Depois da morte de Rick, Matthew assumiu Homem-Hora III. A formação do Batalhão registrada no documento 11 o situa na força governamental antes da batalha de 2023."
});
chapter("A dupla de Paris · Raposa Escarlate","Expansão internacional|A nova Liga",{
 "Vivian":"A primeira Raposa Escarlate começou em 1987. Sua morte em 1996 encerrou o mandato de nove anos. Constance assumiu o posto a partir dessa perda.",
 "Constance":"Constance sucedeu Vivian em 1996. Como segunda Raposa Escarlate, aparece entre os agentes encaminhados aos Guardiões Globais na redistribuição de 2024."
});
chapter("A geração de 1997","Justiça Jovem|Dissolução",{
 "Amazona":"Entrou na Justiça Jovem sob a orientação de Cyborg e Troia. Em 2019, após o encerramento do programa, integrou a formação temporária dos Titãs liderada por Estelar.",
 "Segredo":"A formação de 1997 reuniu Segredo, Impulso, Robin, Superboy, Amazona e Flechette. O vínculo com os dois mentores pertence ao período em que os Titãs adotaram o nome Justiça Jovem.",
 "Flechette":"A lista de 1997 situa Flechette na primeira turma da Justiça Jovem. Essa fase da organização juvenil veio depois da Corporação Infinito e dos Titãs. A data de saída individual permanece em aberto."
});
chapter("Os primeiros investigadores","Novos vigilantes|Renegados|Crise Final",{
 "Metamorfo":"Metamorfo integrou a equipe urbana de 1966. Em 1969, ocupou a vaga de Carter na Liga. Voltou a combater ao lado do Marciano na Crise Final, quando ambos morreram.",
 "Judomaster":"Hadley Jagger estreou em 1961. O primeiro Judomaster aparece entre os combatentes da estrutura governamental. Na fase das embaixadas, o segundo titular ocupou uma vaga na Liga China."
});
chapter("A guerra de duas gerações","Stormwatch|Change or Die|Authority",{
 "The High":"Em 1997, The High tentou reorganizar a sociedade por meio da ação metahumana. Henry Bendix sabotou a iniciativa. O confronto marcou a época em que Angela Spica assumiu a identidade de Engenheira.",
 "Rose Tattoo":"Rose Tattoo aparece no conflito de 1996 em torno de Stormwatch Black. A crise também envolveu Kaizen Gamorra e a unidade clandestina formada por Jenny Sparks, Swift e Hawksmoor.",
 "Ladytron":"Em 2025, Ladytron ocupava uma das posições supervisionadas por Jackson King na Authority. A equipe central operava acima das duas divisões, Stormwatch e WildC.A.T.s.",
 "Battalion":"Battalion integrou a primeira força orbital sob Bendix em 1986. O codinome individual permanece separado do nome coletivo Batalhão da Justiça, comandado por Magog em 2021.",
 "Fuji":"A formação inaugural de Stormwatch em 1986 incluiu Fuji e Winter. Após o encerramento das embaixadas em 2019, Fuji passou à estrutura de cooperação internacional dos Guardiões."
});
chapter("Da guerra à reconstrução","Expansão da Era de Ouro|Projeto M|Fim da guerra",{
 "Black X":"A revisão de 1940 o inclui entre os novos agentes. Dois anos depois, integrou a Força-Tarefa X sob Rick Flag Sr. A missão antecedeu em duas décadas o Esquadrão permanente.",
 "Spider Widow":"A vigilante aparece entre as estreias de 1940 com Black X e Tarântula. Sua inclusão na expansão da Era de Ouro preserva uma identidade separada do Spider dos Sete Soldados.",
 "Red Torpedo":"O documento 04 propõe nascimento em 1903 e estreia em 1940. Red Torpedo ingressou nos Combatentes em 1941 e morreu em 1944, antes do fim da guerra.",
 "Neon":"Nascido em 1910 na cronologia proposta, estreou em 1940 e entrou nos Combatentes no ano seguinte. O fim da carreira em 1953 antecede em vinte e um anos a morte registrada em 1974.",
 "Captain Triumph":"A cronologia proposta situa o nascimento em 1918, a estreia e o ingresso nos Combatentes em 1943. Continuou em atividade até 1955 e morreu em 1981.",
 "Invisible Hood":"O documento 04 propõe que tenha nascido em 1909. Estreou em 1939 e ingressou nos Combatentes em 1941. Morreu no ano seguinte.",
 "Quicksilver":"A revisão da guerra situa a estreia de Quicksilver em 1939, na mesma leva de TNT e Red Bee. A inclusão posterior no catálogo preserva a participação individual durante o primeiro ciclo de heróis.",
 "Johnny Thunder":"A proposta do documento 04 situa o nascimento em 1918 e a estreia em 1940. A entrada nos Combatentes veio no pós-guerra, em 1946. Deixou o campo em 1954 e morreu em 1987.",
 "Miss America":"A revisão 04 registra o ingresso nos Combatentes em 1941. Em 1956, continuava na equipe enquanto a Sociedade permanecia suspensa. A carreira terminou em 1960 e a proposta de morte aponta para 1992.",
 "Captain Comet I":"A carreira proposta se estende de 1951 a 1975. Após a aposentadoria, o primeiro Capitão Cometa colaborou na emergência de 1985. A consolidação de destinos propõe a morte em 2005."
});
chapter("Pioneiros independentes","Expansão|Primeira geração|Pós-guerra",{
 "Black Terror":"A cronologia de 1938 situa Black Terror na geração de Jay Garrick e Wesley Dodds. O documento 12 propõe uma sucessão em 1962 e outra em 1995. Os dois anos continuam em avaliação.",
 "Fighting Yank":"Sua atividade aparece na primeira geração de 1938 e ganha espaço em 1942 com Flame. A proposta de um descendente para 1972 depende de estabelecer o encerramento da carreira anterior.",
 "Green Lama":"O nome aparece entre os vigilantes de 1936, ano do retorno de Hipólita. A passagem para um discípulo tibetano em 1975 foi sugerida no documento 12, sem confirmação da troca.",
 "Mr Scarlet":"O documento 03 registra a estreia de Brian Butler como Senhor Escarlate em 1947. Trabalhou com Pinky como aprendiz. Um segundo titular aparece entre os projetos de adaptação posteriores.",
 "Pinky":"O ingresso de Pinky na atividade heroica está ligado à estreia de Brian Butler em 1947. O registro descreve aprendizado ao lado de Mr Scarlet, sem atribuir a Pinky uma sucessão automática."
});
chapter("Expansão internacional · Millennium","Millennium|Invasão|Guardiões em crise",{
 "Gloss":"Na crise de 1987, o nome de Gloss apareceu ao lado de Jet e Extraño entre os candidatos aos Guardiões. A revisão 17 registra a candidatura durante a investigação das infiltrações.",
 "Extraño":"O nome de Extraño aparece no catálogo internacional e na seleção de 1987. A candidatura à equipe da ONU veio durante a crise dos Caçadores Cósmicos, quando Hal e John investigavam as infiltrações.",
 "Jet":"A seleção de 1987 situou Jet entre as possibilidades de expansão dos Guardiões. A revisão posterior conservou o registro de candidatura sem definir o ano de ingresso.",
 "Seraph":"Serafim aparece nas relações internacionais dos Guardiões durante a década de 1980. Depois da morte de Estrela Vermelha, o documento 10 situa a aposentadoria de Serafim na crise de 2018.",
 "Tuatara":"A primeira parte da carreira de Tuatara está vinculada aos Guardiões Globais. A revisão da Invasão no documento 08 registra sua morte em 1988. A inclusão no catálogo internacional conserva a memória desse período."
});
chapter("Guardiões Globais · A transição de 2019","Guardiões em crise|Dissolução|A nova Liga",{
 "Aztek":"A primeira atuação de Aztek no México foi situada em 1997. Depois do encerramento das embaixadas, passou à estrutura da ONU. A relação dos Guardiões ainda o inclui após Reino do Amanhã.",
 "Mulher-Coruja":"O catálogo internacional usa também o nome Owlwoman. A Mulher-Coruja permaneceu nos Guardiões durante a chegada dos integrantes das antigas embaixadas em 2019.",
 "Pequena Sereia":"Little Mermaid aparece como Pequena Sereia nas listas da ONU. Em 2019, manteve o vínculo com os Guardiões, que receberam parte dos integrantes da Liga.",
 "Fahrenheit":"A formação de 2019 manteve Fahrenheit nos Guardiões Globais. O documento 12 inclui seu nome entre as possíveis baixas de 2023. O desfecho permanece em discussão.",
 "Cascade":"Na transição determinada pela dissolução de 2019, Cascade já estava entre os integrantes dos Guardiões. Permaneceu na relação internacional depois da chegada dos novos agentes.",
 "Sandstorm":"O documento 11 registra Sandstorm no núcleo que continuou respondendo à ONU em 2019. O nome volta a aparecer na composição de referência dos Guardiões Globais.",
 "Demônio da Tasmânia":"Os registros da Invasão de 1988 já o situam entre os Guardiões. Em 2019, seu nome volta à composição internacional. As duas datas documentam momentos distintos da carreira.",
 "Doutor":"Os Guardiões mantiveram o agente chamado Doutor na reorganização de 2019. O nome identifica um integrante da estrutura internacional, separado dos legados de Fate e Meia-Noite.",
 "Dragão Celestial":"O quadro dos Guardiões de 2019 inclui Dragão Celestial entre os integrantes que permaneceram após a dissolução da Liga. A relação posterior o conserva na estrutura da ONU.",
 "Relâmpago":"Jennifer Pierce aparece em 2012 como Lightning, na geração de Nightstar. A trajetória como Relâmpago passa pela equipe brasileira de 2017 e pela formação de referência dos Guardiões.",
 "Amazing-Man III":"O terceiro mandato de Amazing-Man pertence a uma geração posterior à perda do segundo na Crise Cósmica. O atlas situa o terceiro titular nos Guardiões Globais.",
 "Courtney Whitmore":"Courtney atua como Stargirl, uma identidade ligada ao legado de Star-Spangled Kid. O registro da década de 2000 a situa na Justiça Jovem. Em 2019, participou dos Titãs temporários. A formação de referência a inclui nos Guardiões.",
 "Optiman":"A revisão internacional de 1968 abre espaço para a introdução gradual de Optiman. A história de 2018 o situa na mesma Terra dos demais heróis. Seu nome está na formação internacional dos Guardiões.",
 "Flashlight":"A adaptação internacional distingue Flashlight dos titulares terrestres do setor 2814. Aparece na geração discutida em 2018 e na lista posterior dos Guardiões Globais."
});
chapter("Stormwatch · Duas formações","Stormwatch|Final Orbit|Authority",{
 "Hellstrike":"Sob Bendix, Hellstrike participou da formação orbital de 1986. O nome reaparece em 2025 entre os integrantes de Stormwatch sob a nova direção governamental.",
 "Diva":"Diva integrou a primeira força orbital da ONU. Depois da suspensão institucional de 2008, o próximo quadro consolidado com seu nome é o da divisão reorganizada em 2025.",
 "Stratos":"A estreia institucional de Stormwatch em 1986 reuniu Stratos e Cannon. Em 2025, os dois constam novamente na mesma divisão. Os registros não presumem continuidade de serviço durante a suspensão.",
 "Cannon":"Cannon serviu na equipe orbital de Bendix em 1986. Em 2025, Stormwatch tem outro comando. A composição sob a Authority conserva seu nome ao lado dos veteranos Diva e Hellstrike."
});
chapter("Wetworks · A operação de 1987","Wetworks",{
 "Grail":"Em 1987, Grail atuou sob Jackson Dane no combate às facções vampíricas. A participação documentada é posterior à experiência de Dane no Team 7.",
 "Mother One":"O documento 16 registra Mother One entre os seis agentes reunidos por Dane para enfrentar facções vampíricas. A operação de 1987 estabelece sua ligação com Wetworks.",
 "Pilgrim":"A ficha de Pilgrim começa na ofensiva de 1987, quando Dane conduziu Wetworks contra grupos vampíricos. Grail e Mother One aparecem na mesma formação.",
 "Jester":"O registro de Wetworks situa Jester na missão de 1987. A identificação fica separada da de Charles Lambert, o Jester belga aposentado ao fim da Segunda Guerra.",
 "Dozer":"A primeira formação documentada de Dozer é Wetworks. Em 1987, participou com Pilgrim e Crossbones do grupo que acompanhou Jackson Dane na campanha contra as facções vampíricas.",
 "Crossbones":"O nome de Crossbones completa a formação de Wetworks sob Dane em 1987. O arquivo de WildStorm documenta a campanha contra as facções vampíricas e deixa em aberto a saída individual."
});
chapter("DV8 · O programa de Ivana Baiul","Gen13 e DV8",{
 "Threshold":"O levantamento de 2002 coloca Threshold entre os jovens sob controle de Ivana Baiul. Sua trajetória pertence ao grupo DV8 no momento em que Lynch ajudava os sobreviventes de Gen13 a escapar.",
 "Bliss":"Bliss consta na lista de experimentos de Ivana Baiul em 2002. A permanência em DV8 a distingue dos jovens encaminhados à formação juvenil depois da denúncia de Lynch.",
 "Copycat":"A primeira identificação de Copycat no documento 16 ocorre no grupo DV8, em 2002. Os registros da fuga do outro grupo não incluem seu nome entre os cinco sobreviventes transferidos.",
 "Sublime":"Em 2002, Sublime aparece no levantamento de DV8 sob direção de Ivana Baiul. O documento preserva a origem experimental da personagem sem determinar seu destino posterior.",
 "Powerhaus":"O registro de Powerhaus faz parte do programa DV8, contemporâneo da denúncia de Lynch em 2002. O arquivo mantém o vínculo com Ivana Baiul e não estabelece uma transferência para a Justiça Jovem.",
 "Evo":"O documento 16 situa Evo entre os sete participantes conhecidos de DV8. A crise de 2002 separou a trajetória desse grupo da dos cinco jovens auxiliados por Lynch.",
 "Frostbite":"Frostbite integra a relação de DV8 em 2002. O controle de Ivana Baiul é o último vínculo registrado nessa etapa. A formação permanece classificada como programa experimental."
});
chapter("Os resgates de 2021","Dissolução|Magog",{
 "Super Choque":"Em 2019, Super Choque integrou os Titãs que voltaram a atuar de modo independente. Em 2021, trabalhou nos resgates ao lado de Nightstar, Gear e Micron, enquanto Magog assumia o Batalhão."
});
