// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu limpo: secoes com divisoria e linha pulada, so o nome
// do comando em cada linha, facil de ler no celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 🌐 MENU GERAL 』━━━╮

Nível, figurinhas e suporte.

🤖 *O BOT*

${p}menu
${p}ping
${p}totalcmd
${p}info
${p}prefixo
${p}dono
${p}github
${p}premium
${p}aluguel

━━━━━━━━━━━━━━━

🎨 *FIGURINHAS*

${p}s
${p}figaudio
${p}figaleatoria
${p}brat
${p}emojimix
${p}ttp
${p}take
${p}rename

━━━━━━━━━━━━━━━

👥 *PESSOAS E GRUPO*

${p}avatar
${p}infogrupo
${p}grupo
${p}regras
${p}listadm
${p}avisoadm
${p}bam

━━━━━━━━━━━━━━━

🎉 *ROLÊ*

${p}role
${p}entrarrole
${p}roles
${p}sairrole
${p}cancelarrole

━━━━━━━━━━━━━━━

🎖️ *NÍVEL E RANKINGS*

${p}nivel
${p}meustatus
${p}topnivel
${p}rankgold

━━━━━━━━━━━━━━━

📩 *FALE COM O DONO*

${p}indicacao
${p}bug

━━━━━━━━━━━━━━━

🔥 *NOVIDADES*

${p}radio
${p}podcast
${p}noticiahoje
${p}noticiafutebol
${p}compatibilidade
${p}nomesignificado
${p}numerologia
${p}pedranascimento
${p}filmehoje
${p}seriehoje
${p}receitabolo
${p}receitapizza
${p}signoamor

━━━━━━━━━━━━━━━

🌟 *FRASES E DICAS*

${p}frasedodia
${p}versiculo
${p}oracao
${p}fraseamor
${p}frasemotivacional
${p}contagemregressiva
${p}dicaestudo
${p}dicadinheiro
${p}dicacelular
${p}fatobrasil
${p}fatomundo
${p}proverbio
${p}citacao
${p}reflexao
${p}mensagempositiva


━━━━━━━━━━━━━━━

🌍 *CURIOSIDADES NOVAS*

${p}curiosidadeanimal
${p}curiosidademar
${p}curiosidadeinseto
${p}curiosidadedinossauro
${p}curiosidadepirata
${p}curiosidadeesporte
${p}curiosidademusica
${p}curiosidadecinema
${p}curiosidadecomida
${p}curiosidadeinvencao
${p}curiosidadelua
${p}curiosidadevulcao

━━━━━━━━━━━━━━━

🔥 *DESAFIOS*

${p}desafiofitness
${p}desafiocasal
${p}desafioamigos
${p}desafiofamilia
${p}desafioestudo


━━━━━━━━━━━━━━━

🎭 *FRASES E MEMES*

${p}memefrase
${p}fraseanime
${p}frasedefilme
${p}frasedeserie
${p}frasefutebol
${p}frasegamer
${p}frasemusica
${p}proverbiochines
${p}ditadopopular
${p}giria
${p}onomatopeia

━━━━━━━━━━━━━━━

📜 *POESIA E CORDEL*

${p}haiku
${p}quadra
${p}cordel
${p}repente

━━━━━━━━━━━━━━━

📅 *HOJE NA HISTÓRIA*

${p}santododia
${p}nasceuhoje
${p}fatohistorico

━━━━━━━━━━━━━━━

🎬 *CLÁSSICOS E MÚSICA*

${p}filmeclassico
${p}serieclassica
${p}livroclassico
${p}animeclassico
${p}jogoclassico
${p}albumclassico
${p}musicaclassica
${p}artista
${p}banda
${p}generomusical
${p}instrumentomusical

━━━━━━━━━━━━━━━

🎙️ *VOZES COM EFEITO*

${p}voz

━━━━━━━━━━━━━━━

🗣️ *VOZES DE TEXTO*

${p}vozrobo
${p}vozcrianca
${p}vozidoso
${p}eco
${p}textolento
${p}textorapido

━━━━━━━━━━━━━━━

🌎 *TERRA E CÉU*

${p}coordenadas
${p}estacoes
${p}faseslua
${p}eclipse

━━━━━━━━━━━━━━━

🆘 *UTILIDADE PÚBLICA*

${p}primeirosocorros
${p}emergencia
${p}cnh
${p}multa
${p}salariominimo
${p}reciclagem

━━━━━━━━━━━━━━━

🌤️ *DIA A DIA*

${p}boatarde
${p}jantar
${p}lanche


━━━━━━━━━━━━━━━

🌟 *NOVOS — GRUPO E SOCIAL*

${p}soquinho
${p}cavalinho
${p}empurrarnobalanco
${p}girarnodanca
${p}massagemombros
${p}pentearcabelo
${p}fazertranca
${p}colocarcoroa
${p}entregarmedalha
${p}buquedeflores
${p}servircafe
${p}cobrircomcobertor
${p}contarhistoriapara
${p}torcerpor
${p}defendernochat
${p}convidarparajogar
${p}pedirperdao
${p}tirarselfiecom
${p}soltarpipacom
${p}cozinharcom
${p}rankpontual
${p}rankdorminhoco
${p}rankcomilao
${p}rankatrasado
${p}rankmemero
${p}rankcozinheiro
${p}rankaventureiro
${p}rankatleta
${p}amigosecreto
${p}premiosgrupo
${p}sortearmembro
${p}duplasaleatorias
${p}ordemapresentacao
${p}timesbalanceados
${p}capitaesdraft
${p}sortearfuncao
${p}desafiosemana
${p}habitogrupo
${p}metagrupo
${p}placargrupo
${p}presencagrupo
${p}tarefasgrupo
${p}vaquinhagrupo
${p}turnosgrupo
${p}filadeespera
${p}perguntadodia
${p}elogiocorrente
${p}achadoseperdidos
${p}agenda
${p}amigooculto
${p}aprendizado
${p}apresentacao
${p}backlogjogos
${p}bancodeideias
${p}beberagua
${p}bolaoamigos
${p}caixadesugestoes
${p}carona
${p}cartadeamor
${p}cartaoaniversario
${p}chaveamento
${p}checkin
${p}clubedolivro
${p}desafio7dias
${p}diariobordo
${p}emprestei
${p}escalagrupo
${p}eventogrupo
${p}exercicio
${p}fiado
${p}filmeparaver
${p}foco
${p}gratidao
${p}habito
${p}humor
${p}humorgrupo
${p}interesses
${p}leitura
${p}listadesejos
${p}mentoria
${p}meta
${p}montartimes
${p}orcamentopessoal
${p}pedidodesculpas
${p}playlistgrupo
${p}presenteaniversario
${p}promessa
${p}reconhecer
${p}registrosonho
${p}registrosono
${p}resumoreuniao
${p}revisaosemana
${p}rotinamanha
${p}sessoesestudo
${p}tarefas
${p}trocafavores
${p}autorlivro
${p}livrotema
${p}livrosemalta
${p}atorserie
${p}cartamagic
${p}cartayugioh
${p}digimoninfo
${p}rickandmorty
${p}starwarspersonagem
${p}harrypotterpersonagem
${p}feiticohp
${p}tipopokemon
${p}habilidadepokemon
${p}golpokemon
${p}itempokemon
${p}berrypokemon
${p}geracaopokemon
${p}timeinfo
${p}jogadorinfo
${p}tabelaliga
${p}proximojogotime
${p}f1classificacao
${p}f1corridas
${p}xadrezjogador
${p}lichessjogador
${p}jogossteam
${p}promocaogame
${p}buscamusica
${p}piadapai
${p}chucknorris
${p}oquefazer
${p}frasedodiaen
${p}poemaingles
${p}noticiastecnologia
${p}noticiascnn
${p}noticiasmundo
${p}noticiascanaltech
${p}avisofixado
${p}muralgp
${p}recadogp
${p}sugestaogp
${p}faqgp
${p}glossariogp
${p}termogp
${p}linksgp
${p}confirmarpresenca
${p}listapresenca
${p}chamadagp
${p}entrarfila
${p}sairfila
${p}filagp
${p}metagp
${p}desafiogp
${p}cumprirdesafio
${p}rankdesafio
${p}votaropcao
${p}resultadovotacao
${p}votacaogp
${p}ticketgp
${p}meustickets
${p}addpauta
${p}pautasgp
${p}atagp
${p}tarefasgp
${p}cargosgp
${p}plantaogp
${p}resumogp
${p}descricaogp
${p}ativoshoje
${p}topfigurinhasgp
${p}eventosgp
${p}confirmarevento
${p}listaconfirmados
${p}melembra
${p}meuslembretes
${p}cancelarlembrete
${p}alarmechat
${p}pomodoro
${p}quediasemana
${p}quantosdias
${p}datafutura
${p}progressotempo
${p}semanadoano
${p}feriadosmes
${p}relogiobrasil
${p}diasuteismes
${p}fimdesemana
${p}proximasdatas
${p}diasdomes
${p}anobissexto

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
