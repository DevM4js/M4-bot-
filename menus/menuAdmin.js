// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu limpo: secoes com divisoria e linha pulada, so o nome
// do comando em cada linha, facil de ler no celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 🛡️ MENU ADM 』━━━╮

Só administradores do grupo.

👥 *MEMBROS*

${p}ban
${p}promover
${p}rebaixar
${p}adv
${p}rmadv
${p}listadv
${p}denuncias
${p}x9

━━━━━━━━━━━━━━━

🔇 *CONTROLE DO GRUPO*

${p}mute1
${p}unmute1
${p}mute2
${p}unmute2
${p}mutados
${p}del
${p}hidetag
${p}citar
${p}linkgp
${p}nomegp
${p}descgrupo
${p}fotogrupo

━━━━━━━━━━━━━━━

🚫 *ANTI-LINK*

${p}antilink

━━━━━━━━━━━━━━━

🌊 *ANTI-FLOOD, ANTI-PALAVRA E ANTI-PAYMENT*

${p}antiflood
${p}antifloodcmd
${p}antipalavra
${p}antipayment

━━━━━━━━━━━━━━━

📜 *REGRAS DO GRUPO*

${p}addregra
${p}delregra

━━━━━━━━━━━━━━━

👋 *MENSAGEM DE BEM-VINDO*

${p}bemvindo
${p}ftbv

━━━━━━━━━━━━━━━

🚪 *MENSAGEM DE SAÍDA*

${p}saida
${p}ftback

━━━━━━━━━━━━━━━

📢 *AVISOS E INATIVOS*

${p}avisogrupo
${p}marcartodosfoto
${p}marcarinativos
${p}limparinativos
${p}antifakefoto

━━━━━━━━━━━━━━━

🔗 *LINKS E ADM TEMPORÁRIO*

${p}linknovo
${p}revogarlink
${p}promovertempo
${p}rebaixartempo

━━━━━━━━━━━━━━━

🛡️ *CONTROLE DO GRUPO*

${p}slowmode
${p}soadm
${p}conversa
${p}gpf
${p}gpa
${p}iniciarvotacao
${p}escolhernumero
${p}votar
${p}tse
${p}apuracao
${p}titulodeeleitor


━━━━━━━━━━━━━━━

👥 *MEMBROS*

${p}contarmembros
${p}listamembros
${p}desbanir
${p}donogp
${p}criacaogp
${p}aniversariantes

━━━━━━━━━━━━━━━

⚠️ *ADVERTÊNCIAS NOVAS*

${p}limparadv
${p}totaladv

━━━━━━━━━━━━━━━

⏰ *LEMBRETE*

${p}lembretegp


━━━━━━━━━━━━━━━

👥 *MEMBROS NOVOS*

${p}listavip
${p}totaladm
${p}membrosnovos
${p}aniversariogp
${p}convite
${p}qrgp

━━━━━━━━━━━━━━━

🎛️ *MODOS DO GRUPO*

${p}horariosilencio
${p}modofesta
${p}modoserio

━━━━━━━━━━━━━━━

🛡️ *ANTI-MÍDIA*

${p}antifigurinha
${p}antiaudio
${p}antifoto
${p}antivideo


━━━━━━━━━━━━━━━

🛡️ *NOVOS — ADMINISTRAÇÃO*

${p}fixaraviso
${p}tirarfixado
${p}limparmural
${p}removerrecado
${p}versugestoes
${p}limparsugestoes
${p}addfaq
${p}removerfaq
${p}addtermo
${p}removertermo
${p}addlinkgp
${p}removerlinkgp
${p}abrirchamada
${p}fecharchamada
${p}chamarproximo
${p}limparfila
${p}definemeta
${p}somarmeta
${p}zerarmeta
${p}criardesafio
${p}encerrardesafio
${p}abrirvotacao
${p}encerrarvotacao
${p}relatoriogp
${p}inativosgp
${p}veteranosgp
${p}exportarnomes
${p}agendaraviso
${p}avisosagendados
${p}cancelaraviso
${p}listatickets
${p}responderticket
${p}fecharticket
${p}limparpautas
${p}registrarata
${p}addtarefa
${p}concluitarefa
${p}removetarefa
${p}addcargo
${p}removercargo
${p}definirplantao
${p}criarevento
${p}cancelarevento

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
