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
