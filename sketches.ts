import type {Biography} from "./villains";
import {selection} from "./selection";
import {historical} from "./atlas";

// Sinopses de trabalho exclusivas das fichas. Nunca geram eventos nem filiações.
export const sketches:Record<string,Biography>={};
const periods=new Map<string,number>();
for(const era of historical)for(const [year,name] of era[4])periods.set(name,year);
function draft(group:string,rows:Record<string,string>){
 for(const [name,story] of Object.entries(rows)){
  const origin=selection.find(r=>r[0]===name);
  const date=origin?.[2].match(/Introdução proposta para (\d{4})/)?.[1];
  const period=periods.get(name);
  const year=date??period;
  sketches[name]={theme:group+(year?" · "+year:"")+" · Sinopse proposta",story,connections:[],appearances:[]};
 }
}
draft("Antes do Kansas",{
 "Shiva":"Contratada para identificar um lutador em uma gravação sem rosto, reconhece a própria técnica. Para encontrar o aluno que a imitou, precisa voltar ao primeiro ginásio que a expulsou.",
 "Buddha":"Um abrigo ganha fama por jamais ter sido atingido nos combates. Quando uma multidão cerca o prédio, Buddha revela a rede de vigias que permitia evacuar cada rua a tempo.",
 "Kabuki Kommando":"Uma companhia de teatro perde seu contrarregra na noite de estreia. Ao seguir as marcações deixadas no palco, descobre um percurso de fuga escondido nos cenários.",
 "Tokyo Rose":"Uma transmissão anuncia ataques que ainda não aconteceram. Tokyo Rose reconhece a fita de ensaio da própria voz e corre para desmontar a fraude antes que o pânico esvazie o porto.",
 "Cossack":"Contratado para escoltar um trem, percebe que um dos vagões foi apagado dos registros. A decisão de parar na fronteira transforma os passageiros clandestinos nas únicas testemunhas de uma operação de desaparecimento.",
 "Dragon":"O último sobrevivente de um incêndio insiste que foi salvo por um monstro. Dragon aceita a descrição para proteger a identidade da pessoa que abriu a saída de emergência.",
 "Demon Damsel":"Uma pequena cidade a acusa de trazer a noite consigo. Durante o apagão seguinte, ela segue as luzes que continuam acesas até uma instalação que consome a energia de todo o vale.",
 "Von Bach":"Descobre que a gravação de uma vitória sua foi usada para intimidar testemunhas. A única cópia integral mostra o que aconteceu depois que o público deixou a arena.",
 "Cathedral":"Um sino continua tocando debaixo dos escombros. Ao abrir caminho até a cripta, Cathedral encontra um grupo de moradores que marcou no piso os nomes dos desaparecidos.",
 "Manotaur":"Preso em um centro de detenção cujo mapa muda a cada reforma, passa a orientar os recém-chegados pelo som dos canos. O mesmo percurso acaba servindo à fuga de um adversário.",
 "Tusk":"Depois de abrir uma avenida para um comboio de socorro, descobre que as câmeras registraram apenas a destruição. Volta ao bairro para ajudar os moradores a reconstruir as fachadas.",
 "666":"O identificador de uma cela vira a assinatura de uma série de ameaças. Para descobrir quem as envia, o antigo ocupante precisa provar que o bloco foi desativado anos antes.",
 "Pinwheel":"Uma feira encerra as atividades quando suas estruturas começam a girar sozinhas. Pinwheel percebe que a vibração acompanha uma escavação clandestina sob a praça.",
 "Nuculoid":"Os sensores de um hospital disparam sempre que se aproxima. Do lado de fora, identifica no padrão dos alarmes a rota de um carregamento que passou pelo prédio antes de sua chegada.",
 "Black Mongul":"Exige que uma cidade entregue seu melhor combatente. Uma delegação de sobreviventes comparece ao encontro com os relatos de todas as cidades que aceitaram o mesmo desafio.",
 "Phoebus":"A luz que produz durante um resgate encobre o sinal de uma segunda equipe. Para encontrá-la em meio à fumaça, precisa aprender o código de lanternas dos bombeiros locais.",
 "N-I-L-8":"Uma patrulha automatizada insiste em classificar ambulâncias como veículos de combate. N-I-L-8 preserva o registro da primeira ordem recebida e o apresenta a quem perdeu a família no bloqueio.",
 "Trix":"Uma brincadeira com os telões de uma praça revela uma lista de pessoas sob vigilância. Trix tem poucos minutos para alertá-las antes que a transmissão seja descoberta.",
 "Stars":"Durante uma evacuação, marcas luminosas nos telhados indicam quais casas já foram vistoriadas. Stars percebe que alguém está repetindo o sinal em ruas onde ninguém entrou.",
 "Stripes":"Uma faixa pintada no asfalto deveria conduzir moradores à saída da cidade. Stripes percorre o trajeto de trás para frente e encontra o ponto em que o desvio foi adulterado.",
 "Germ-Man":"Responsabilizado por um surto de medo em um terminal, coleta os depoimentos dos passageiros. Todos repetem a mesma frase de um anúncio que deixou de ir ao ar.",
 "Menagerie":"Depois de uma enchente, os animais de um parque se recusam a atravessar uma ponte. Menagerie segue a margem e encontra o pilar que cedeu sob a água.",
 "Filha Brainiac":"Recebe um catálogo de cidades descritas como perdidas. Uma delas ainda responde. Ao abrir contato, ouve moradores exigindo que o arquivo devolva os nomes que lhes foram retirados.",
 "Harlequin":"Uma máscara aparece em fotografias de manifestações rivais. Harlequin descobre que várias pessoas a usam para proteger testemunhas e decide investigar quem está reunindo as imagens."
});
draft("Legado em estudo",{
 "Zatara II":"Ao preparar uma homenagem a Giovanni, Zachary encontra instruções para um número que exige dois artistas. Convida Zatanna para reconstruí-lo antes de decidir como assinar o próprio espetáculo.",
 "Tornado Vermelho III":"Um pedido de socorro permanece na memória de uma máquina desligada. A investigação de quem o recebeu pela última vez coloca em debate a responsabilidade de um sucessor pelas missões interrompidas.",
 "Bulletman II":"Um candidato visita o local do resgate de 1948. Os testemunhos dos moradores contradizem a placa comemorativa e mudam o primeiro exercício que ele preparava para os voluntários.",
 "Bulletgirl II":"Uma pesquisadora encontra os cadernos de voo deixados na aposentadoria de Bulletgirl. A última página descreve como pousar carregando outra pessoa, uma lição que orienta seu primeiro salvamento.",
 "Sandman III":"Um antigo caso de Wesley reaparece entre os papéis de Sandy. Quem pretende continuá-lo precisa localizar uma testemunha que passou décadas evitando qualquer pessoa com aquela máscara.",
 "Guardião Dourado":"O responsável por um memorial recebe um escudo que ninguém reclama. Ao percorrer o bairro, identifica os trabalhadores que o repararam depois de cada batalha.",
 "Aleea Strange":"Uma carta vinda de Rann chega com duas traduções incompatíveis. Aleea leva os intérpretes à mesma mesa para descobrir qual palavra transformou um convite em ameaça.",
 "Living Doll":"Durante uma busca em miniaturas de prédios demolidos, identifica uma sala ausente das plantas oficiais. O modelo permite localizar o último acesso a um arquivo subterrâneo.",
 "Midnight II":"Um repórter pesquisa as operações do primeiro Midnight nos Combatentes. Uma identificação errada conduz aos arquivos de McNider e obriga o jornalista a separar as duas carreiras antes de publicar.",
 "Robotman II":"Um corpo mecânico destinado ao museu traz peças de várias épocas. A pessoa encarregada da restauração precisa decidir quais reparos preservar como testemunho das equipes que cuidaram dele.",
 "Captain Comet II":"Décadas depois da saída do primeiro Capitão Cometa, um observatório recebe a confirmação de uma mensagem enviada em sua última missão. Cabe à nova geração decidir quem deve responder.",
 "Condor":"A descoberta de uma rota de planadores sobre os Andes leva um piloto a procurar as famílias que mantinham as pistas. A investigação conduz a uma tradição local independente da sucessão de Condor Negro.",
 "Mr Scarlet II":"Uma caixa de processos arquivados por Brian Butler contém um recurso que nunca chegou ao tribunal. Um jovem defensor procura Pinky para reconstituir a última audiência.",
 "Spy Smasher II":"Um arquivo de guerra reúne denúncias verdadeiras e acusações forjadas. Antes de usar a identidade, o investigador precisa devolver a reputação a uma família atingida por um relatório falso.",
 "Darkstar":"Em uma estação isolada, uma mensagem de emergência vem de uma nave dada como desativada. A busca revela uma tripulação que manteve o posto funcionando sem receber ordens.",
 "Avia":"Um registro de voo apresenta a mesma assinatura em dois resgates distantes. Avia segue os horários e encontra um grupo de pilotos que dividia o crédito para proteger refugiados.",
 "Atlas":"Uma cidade pede que Atlas sustente um viaduto enquanto a última rua é evacuada. A demora obriga os moradores a construir um apoio que continue de pé depois de sua partida.",
 "Powerman":"Ao retirar uma locomotiva dos trilhos, descobre um conflito entre o resgate imediato e a única via de abastecimento da região. Os ferroviários propõem desmontá-la peça por peça.",
 "Mysterman":"Uma série de desaparecimentos começa com retratos sem rosto. A investigação conduz a um arquivo de pessoas que pediram novas identidades depois de testemunhar contra uma agência.",
 "Stealth II":"A candidata encontra o nome da antecessora em uma relação de informantes. Para descobrir se houve traição, segue os rastros de uma missão que dependia de alguém ser visto.",
 "Demônio Azul II":"O figurino de uma antiga produção chega a um teatro com marcas de um combate real. O novo intérprete procura a equipe de 1983 para entender por que a última cena foi cortada."
});
draft("Aprendizes da Corporação Infinito",{
 "Kid Terror":"Durante uma simulação de evacuação, Tim percebe que os menores ficaram para trás. Refaz o percurso com eles e apresenta a Hipólita um exercício que muda a ordem de saída.",
 "Boy King":"Pedem ao jovem que lidere uma missão por causa do título. Ele entrega a escolha da rota à única aprendiz que conhece a região e enfrenta a reação dos adultos.",
 "Captain Battle Jr":"Na primeira reunião de 1946, leva uma lista dos civis que o primeiro Captain Battle protegeu. A procura pelos sobreviventes dá ao grupo uma tarefa depois da guerra.",
 "Flame Girl":"Linda visita equipes de combate a incêndios em busca de uma maneira de ajudar sem ampliar o fogo. Uma noite de treinamento termina em resgate quando o depósito vizinho desaba.",
 "Sparky":"Uma falha de iluminação interrompe a prova de ingresso. Sparky monta uma cadeia de sinais com os colegas e descobre que prefere trabalhar com as equipes civis do bairro.",
 "Yank":"Ao receber uma bandeira retirada de uma escola destruída, procura a turma dispersa pela guerra. Cada antigo aluno conserva uma parte da fotografia de formatura.",
 "Doodle":"Os desenhos feitos nas aulas de Lee Travis viram mapas para crianças que ainda não sabem ler. Um erro na legenda revela que a saída mais próxima está trancada.",
 "Eaglet":"Na primeira patrulha aérea, percebe que uma estrada desaparece sob as copas. Volta a pé e encontra um caminho usado por famílias que retornam às suas casas.",
 "Kitten":"Uma operação de busca exige entrar em uma pensão sem assustar os moradores. Kitten conquista a confiança da proprietária e começa a questionar o nome que escolheram para ela.",
 "Davey":"Davey recebe uma caixa de ferramentas de Magno. Para entender a função de cada peça, reúne antigos companheiros que lembram versões diferentes da missão de 1941.",
 "Domino":"Ao organizar os turnos da turma, encontra uma sequência de ausências que acompanha o horário de uma cozinha comunitária. Os aprendizes decidem incluir o serviço entre suas tarefas."
});
draft("Operações da primeira era",{
 "Minute-Man":"O aviso de um ataque chega quando a última balsa está partindo. Minute-Man precisa convencer o capitão a voltar por quem ficou no cais.",
 "Ibis":"Uma coleção retirada de um museu em guerra chega com uma peça a mais. Ibis descobre que o objeto contém os nomes de quem ajudou a salvar as demais obras.",
 "Commando Yank":"Ao escoltar correspondência para a frente de combate, identifica cartas devolvidas de uma unidade ainda em serviço. A busca por seus destinatários revela um hospital improvisado.",
 "Dan Richards":"Duas testemunhas reconhecem o mesmo suspeito em cidades distantes. Richards reconstitui o itinerário de um carro de imprensa e encontra a fotografia que contaminou os depoimentos.",
 "Masquerade":"Para retirar uma testemunha de um hotel vigiado, troca de papel com uma funcionária. O plano muda quando a própria funcionária decide levar consigo outras duas famílias.",
 "Scarab":"Uma escavação interrompida pela guerra deixa uma aldeia sem acesso à água. Scarab segue o traçado de um antigo canal para ajudar os moradores a recuperar a passagem.",
 "Pyroman":"Chamado a um galpão em chamas, percebe que as portas foram abertas antes do alarme. O primeiro socorro veio de um vigia que ninguém incluiu na relação de funcionários.",
 "Man of War":"Recebe ordens para defender um cais já abandonado. Ao ouvir vozes sob o piso, muda a missão para retirar os moradores que se abrigaram nas estruturas da maré.",
 "Captain Courageous":"Dois barcos chegam à costa com versões opostas de um naufrágio. O capitão reúne os sobreviventes e descobre que ainda há uma terceira embarcação à deriva.",
 "Lash Lightning":"Uma tempestade derruba a comunicação entre duas equipes de resgate. Ao seguir a linha caída, encontra um abrigo cheio de pessoas que aguardam notícias do outro lado.",
 "Lady Satan":"Uma rede de informantes começa a receber mensagens assinadas por uma agente desaparecida. Lady Satan reconhece uma referência ao último encontro das duas e volta ao local."
});

draft("Arquivo internacional",{
 "Sunburst japonês":"Depois de uma pane num farol, pescadores usam reflexos no mar para indicar a entrada do porto. O japonês Sunburst segue o sinal e encontra a embarcação que ainda faltava na contagem.",
 "Bushido":"Um espadachim recebe uma lâmina atribuída ao guerreiro de 1467. A pesquisa sobre a peça revela as gerações de artesãos que mantiveram a técnica viva.",
 "Dragonson":"O desenho de um dragão aparece em barcos de várias aldeias. A investigação de Dragonson revela uma antiga rede de transporte entre comunidades isoladas pelas cheias.",
 "Maya":"Uma aldeia perde o acesso à escola depois de um deslizamento. Maya acompanha as crianças pelo caminho mais longo e descobre a nascente que ameaça a segunda ponte.",
 "Celsius":"Durante o resgate de uma equipe em uma geleira, Celsius precisa escolher entre seguir o mapa oficial e confiar nas medições de uma pesquisadora local.",
 "Solstice":"A luz que protege um acampamento atrai olhares indesejados. Solstice e os moradores criam um sistema de sinais que permite encontrar as tendas sem expor as famílias.",
 "Aruna":"Um filme inacabado contém o último registro de uma testemunha. Aruna reúne a equipe de produção para reconstruir o que aconteceu depois da interrupção das filmagens.",
 "Acrata":"Murais de um bairro começam a desaparecer sob anúncios idênticos. Acrata segue a trilha do pintor e encontra os desenhos que documentavam os despejos da região.",
 "Bunker":"Depois de uma enchente, Bunker constrói uma passagem para o hospital. Ao perceber que os moradores voltarão a depender dela, procura quem possa construir uma ponte permanente.",
 "El Muerto":"Seu nome é lido em uma cerimônia para desaparecidos. El Muerto decide procurar a família que o registrou e encontra uma sequência de relatos sobre um resgate sem testemunhas oficiais.",
 "Yara Flor":"Uma disputa pela passagem de barcos ameaça o atendimento de comunidades ribeirinhas. Yara percorre a rota com a equipe de saúde e descobre quem está desviando o combustível.",
 "Lionheart":"Um bairro se divide sobre a remoção de uma estátua. Lionheart encontra no pedestal as cartas dos trabalhadores que ergueram o monumento e organiza uma leitura pública.",
 "Fleur-de-Lis":"Uma cooperativa de restauradores recebe vitrais de uma estação demolida. Ao reunir as peças, Fleur-de-Lis reconhece um antigo ponto de encontro da resistência.",
 "Crimson Fox":"Uma gravação atribuída à Raposa Escarlate mistura as vozes de duas épocas. A investigação compara os arquivos de Vivian e Constance antes de identificar a origem do material.",
 "Olympian":"Atletas desaparecem de uma lista de refugiados depois de uma competição. Olympian reconstitui a viagem com os treinadores e encontra a delegação que aceitou escondê-los.",
 "Inque":"Uma assinatura escura liga invasões em três empresas. Para provar que alguém está reproduzindo seus métodos, Inque decide entrar no único prédio que permaneceu intacto.",
 "Stalker":"Recebe um contrato para seguir um animal visto nos arredores de uma cidade. O rastro conduz a um corredor de fuga usado por moradores que temem os contratantes.",
 "Spellbinder":"Pacientes de bairros diferentes recordam o mesmo assalto. Uma investigação sobre as imagens usadas por Spellbinder mostra como uma lembrança fabricada afetou testemunhas reais.",
 "Andrea Beaumont":"Ao retornar a Gotham, Andrea encontra uma gravação do pai interrompida por uma ligação. O número marcado na fita conduz ao último funcionário de uma empresa encerrada há anos.",
 "Condition Red":"Convocado para uma retirada de emergência, encontra duas ordens incompatíveis assinadas pelo mesmo superior. A decisão de procurar os últimos civis transforma o relatório da missão em prova.",
 "Son of Vulcan":"Uma fundição ameaçada de fechamento guarda os moldes de uma armadura. Ao procurar o dono das peças, encontra uma história de trabalho coletivo que a lenda do herói omitiu.",
 "Peter Cannon":"Peter recebe um desafio que só pode vencer revelando o segredo de um antigo mestre. Prefere investigar quem lucra com a disputa e encontra o adversário na mesma busca.",
 "Alias the Spider":"Um arquivo de 1940 atribui ao arqueiro uma ação em outro país no dia da missão dos Sete Soldados. Um exame das flechas recuperadas pode esclarecer se os dois nomes designavam o mesmo agente.",
 "Farris":"Ao reunir as observações dos antigos Starmen, Farris encontra uma estrela ausente de todos os mapas recentes. A investigação pode começar enquanto Thom ainda é o único titular."
});
draft("Japão feudal",{
 "Takeo":"Na costa sob ataque, Takeo conduz famílias por terraços de cultivo até as colinas. Quando falta uma criança, volta orientado pelas lanternas que os vizinhos deixaram nas janelas.",
 "Bushido histórico":"Sem senhor durante a guerra, o ronin aceita defender um celeiro. Quando os dois exércitos exigem a colheita, convoca os agricultores para decidir o destino do arroz.",
 "Katana histórica":"A espadachim protege uma caravana de artesãos. Uma lâmina quebrada em combate leva o grupo até a oficina que forneceu armas aos dois lados.",
 "Ninja Escarlate":"O espião recebe duas mensagens incompatíveis durante a luta pela unificação. As marcas dos mensageiros revelam que uma ordem foi redigida depois da morte de seu suposto autor.",
 "Samurai Negro":"Um antigo servidor atravessa uma província dividida levando uma carta de salvo-conduto. Ao encontrar os refugiados de uma aldeia, decide repartir com eles a proteção do documento.",
 "Ronin Branco":"Um justiceiro investiga a cobrança de um imposto que os registros do governo já haviam encerrado. Os recibos guardados por uma viúva revelam uma segunda contabilidade."
});
draft("Fronteira e cidades do século XIX",{
 "Firehair":"Um incêndio fecha a trilha de uma caravana. Firehair acompanha o deslocamento dos animais e encontra uma passagem pelo leito de um rio seco.",
 "Scalphunter":"O mapa vendido a uma expedição apaga uma comunidade inteira. Ao chegar ao vale, o explorador procura o responsável pela fraude e devolve aos moradores as escrituras roubadas.",
 "Trigger Twins":"Os irmãos testemunham o mesmo roubo em pontas diferentes da rua. A divergência entre os dois relatos permite descobrir uma saída escondida sob o armazém.",
 "Jonah Hex":"Uma recompensa traz o retrato de um homem que Hex viu ser enterrado. Ele acompanha o dinheiro até o proprietário que tenta tomar as terras da viúva.",
 "Bat Lash":"Uma partida de cartas termina com a posse de uma diligência sem cavalos. Bat Lash segue as pegadas até o povoado onde os animais foram usados para retirar famílias de uma inundação.",
 "Nighthawk":"Uma cidade recebe ameaças assinadas com seu nome. O justiceiro compara a caligrafia com os avisos da estação e encontra o homem que quer expulsar os moradores antes da chegada da ferrovia.",
 "Cinnamon":"Ao investigar a morte de um condutor de diligência, encontra a rota que ele mantinha em segredo para transportar testemunhas até o tribunal.",
 "El Diablo":"Um mascarado usa a fama de uma estrada assombrada para afastar salteadores. Quando uma família desaparece, precisa atravessar a mesma estrada à luz do dia e desfazer a lenda.",
 "Madame .44":"O assalto a uma folha de pagamento deixa uma mina à beira de uma revolta. Madame .44 descobre que os envelopes já saíram vazios do escritório.",
 "Pow-Wow Smith":"Chamado para arbitrar um conflito sobre limites de terra, Smith encontra o marco deslocado depois de uma cheia. O depoimento de uma barqueira muda a investigação.",
 "Roving Ranger":"O patrulheiro segue o rastro de uma montaria desaparecida e encontra uma estação de correio isolada pela neve. Para levar os feridos, precisa restabelecer o caminho que acabava de percorrer.",
 "Zorro":"Na Califórnia, o mascarado intercepta uma ordem de despejo. Uma trilha de selos falsos o conduz ao arquivo onde pequenos proprietários ainda podem provar a posse da terra.",
 "Spring-Heeled Jack":"Uma série de saltos entre telhados espalha pânico em Londres. A investigação de um aprendiz revela as passarelas usadas por um ladrão para fabricar a aparência de um feito impossível.",
 "Capitão Nemo":"Ao encontrar um cabo rompido no fundo do mar, Nemo identifica sinais de um naufrágio fora das cartas náuticas. A busca pelos sobreviventes exige que revele a posição de sua embarcação.",
 "Sherlock Holmes e Watson":"Um cliente traz um relógio que parou antes do crime. Watson identifica uma mancha de remédio na pulseira, e Holmes reconstrói a visita que o cliente omitiu.",
 "Morcego Vitoriano":"Um vigilante percorre os telhados em busca de operários desaparecidos. O emblema que a imprensa lhe atribui nasce de uma sombra projetada pelas chaminés da fábrica.",
 "Alexandre LeRoi":"Negociando obras roubadas, LeRoi convence dois museus a exibir a mesma peça. Uma restauradora identifica o detalhe que ele precisou apagar para sustentar o negócio.",
 "Arsène Lupin":"Um colecionador recebe de volta uma joia antes de descobrir o furto. Lupin deixou no estojo o recibo que liga o dono ao desaparecimento de uma coleção inteira."
});
