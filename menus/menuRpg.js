// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu limpo: secoes com divisoria e linha pulada, so o nome
// do comando em cada linha, facil de ler no celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 ⚔️ MENU RPG 』━━━╮

Pra começar: ${p}criarconta

👤 *SEU PERFIL*

${p}criarconta
${p}perfil
${p}statusrpg
${p}saldo
${p}inventario
${p}conquistas
${p}nivel
${p}rank

━━━━━━━━━━━━━━━

💰 *GANHAR MOEDAS*

${p}trabalhar
${p}diario
${p}minerar
${p}mercador
${p}pescar
${p}colher
${p}missoes
${p}cacar
${p}coletar
${p}treinar

━━━━━━━━━━━━━━━

🛒 *LOJA, BANCO E TRANSFERÊNCIAS*

${p}loja
${p}comprar
${p}equipar
${p}equipamentos
${p}forjar
${p}encantar
${p}reparar
${p}usar
${p}inventario
${p}vender
${p}depositar
${p}sacar
${p}pix
${p}doar
${p}presente

━━━━━━━━━━━━━━━

🛡️ *CLASSE E PROFISSÃO*

${p}classe
${p}habilidade
${p}emprego

━━━━━━━━━━━━━━━

🗺️ *AVENTURA*

${p}explorar
${p}masmorra
${p}boss
${p}bossrpg
${p}curar
${p}prestigio
${p}bau
${p}tesouro
${p}missoes

━━━━━━━━━━━━━━━

⚔️ *COMBATE E CRIME*

${p}lutar
${p}duelo
${p}roubar
${p}crime
${p}torneio

━━━━━━━━━━━━━━━

🎰 *CASSINO E INVESTIMENTO*

${p}apostar
${p}slots
${p}blackjack
${p}loteria
${p}investir

━━━━━━━━━━━━━━━

🍳 *COZINHAR E CRIAR ITENS*

${p}cozinhar
${p}craftar

━━━━━━━━━━━━━━━

🏰 *CLÃS*

${p}clan

━━━━━━━━━━━━━━━

❤️ *SOCIAL E PETS*

${p}namorar
${p}casar
${p}relacionamento
${p}divorciar
${p}terminar
${p}rep
${p}toprep
${p}pets
${p}adotar
${p}alimentar

━━━━━━━━━━━━━━━

🛡️ *OUTROS*

${p}denunciar

━━━━━━━━━━━━━━━

🐾 *PETS E EMPRESA*

${p}lojapet
${p}venderpet
${p}trocarpet
${p}empreender
${p}empresa
${p}contratar
${p}salario
${p}aposentar

━━━━━━━━━━━━━━━

🚜 *FAZENDA E EVENTOS*

${p}comprarterreno
${p}comprarfazenda
${p}plantar
${p}colher
${p}vendercolheita
${p}loteriadiaria
${p}rifa
${p}leilao
${p}apostarcorrida

━━━━━━━━━━━━━━━

🆕 *AVENTURA NOVA*

${p}garimpar
${p}lenhar
${p}pescaria
${p}cacada
${p}ferreiro
${p}alquimia
${p}pocao
${p}forjaritem
${p}mapa
${p}reino
${p}castelo
${p}exercito
${p}dragao
${p}montaria


━━━━━━━━━━━━━━━

🎁 *RECOMPENSAS*

${p}bonusdiario
${p}semanal
${p}mensal
${p}raspadinha

━━━━━━━━━━━━━━━

🏦 *BANCO NOVO*

${p}cofre
${p}extrato
${p}emprestimo
${p}divida
${p}pagar

━━━━━━━━━━━━━━━

💼 *TRABALHO NOVO*

${p}promocao
${p}ferias
${p}horaextra

━━━━━━━━━━━━━━━

🐾 *PET NOVO*

${p}banhopet
${p}passearpet
${p}treinapet
${p}brincapet

━━━━━━━━━━━━━━━

⚔️ *AVENTURA NOVA 2*

${p}arena
${p}pvp
${p}batalha
${p}escavar
${p}nadar
${p}escalar
${p}teleportar
${p}magia
${p}oraculo

━━━━━━━━━━━━━━━

🏰 *GUILDA E COMÉRCIO*

${p}guilda
${p}feira
${p}troca
${p}correio


━━━━━━━━━━━━━━━

🗺️ *MUNDO — LUGARES*

${p}florestaencantada
${p}desertosemfim
${p}montanhagelada
${p}vulcaoativo
${p}ilhadeserta
${p}cavernaescura
${p}ruinasantigas
${p}temploperdido
${p}casteloabandonado
${p}portomagico
${p}feiramedieval
${p}tavernacheia
${p}bibliotecaantiga
${p}torrearcana

━━━━━━━━━━━━━━━

👻 *MUNDO — MISTÉRIO*

${p}naviofantasma
${p}tremfantasma
${p}mansaoassombrada
${p}cemiterioantigo
${p}pantanosombrio
${p}cachoeiramagica
${p}vilarejopequeno
${p}capitaldoreino

━━━━━━━━━━━━━━━

✨ *MUNDO — EVENTOS E MAGIA*

${p}luacheia
${p}eclipsemagico
${p}chuvameteoros
${p}auroraboreal
${p}mapatesouro
${p}portalsecreto
${p}espelhomagico
${p}bolacristal

━━━━━━━━━━━━━━━

🏪 *NEGÓCIOS NOVOS*

${p}estufa
${p}galinheiro
${p}aquario
${p}padaria
${p}pizzaria
${p}barbearia
${p}oficina
${p}loterica
${p}farmacia
${p}petshop

━━━━━━━━━━━━━━━

🌱 *FAZENDA E CASA*

${p}regar
${p}adubar
${p}comprarcasa
${p}reformar

━━━━━━━━━━━━━━━

🚗 *GARAGEM*

${p}comprarcarro
${p}garagem
${p}vendercarro


━━━━━━━━━━━━━━━

⚔️ *NOVOS — RPG E ECONOMIA*

${p}abastecer
${p}acampamento
${p}aceitaroferta
${p}acoesempresa
${p}alugarcarro
${p}apicultura
${p}arenaturnos
${p}armazem
${p}bancocla
${p}batalhapet
${p}bodas
${p}bombeirovoluntario
${p}brinquedopet
${p}buqueflores
${p}carreira
${p}casinhapet
${p}catadorreciclavel
${p}colecionador
${p}concursopet
${p}contrato
${p}corridapet
${p}corridarua
${p}cuidadorpet
${p}cultivarbanana
${p}cultivarcafe
${p}cultivarcana
${p}cultivarmandioca
${p}cultivartomate
${p}destilarforca
${p}djfesta
${p}eletricista
${p}emblemacla
${p}encanador
${p}encontrocasal
${p}ensinartruque
${p}entregador
${p}esculpir
${p}explorarmasmorra
${p}faxinacasa
${p}fazerantidoto
${p}feirante
${p}festacasa
${p}fotografoevento
${p}fundir
${p}garcom
${p}guerradeclas
${p}iscas
${p}jardineiro
${p}joalheria
${p}lapidar
${p}mecanico
${p}medalhas
${p}mesversario
${p}mineracaoprofunda
${p}missoescla
${p}moveis
${p}museu
${p}ofertavenda
${p}passarinhar
${p}pedreiro
${p}perfumaria
${p}pescaaltomar
${p}pescanoturna
${p}piscicultura
${p}precosmercado
${p}professorparticular
${p}programadorfreela
${p}prospeccao
${p}rankingclas
${p}recrutamentocla
${p}relaxarcasa
${p}renovarvotos
${p}revisaocarro
${p}segurancanoturno
${p}socorrista
${p}taxista
${p}titulorpg
${p}torreinfinita
${p}vacinapet
${p}vaquinha
${p}veterinario
${p}visitacasa

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
