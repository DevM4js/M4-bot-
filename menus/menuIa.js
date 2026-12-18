// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu limpo: secoes com divisoria e linha pulada, so o nome
// do comando em cada linha, facil de ler no celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 🤖 MENU IA 』━━━╮

IA, voz e tradução.

🤖 *INTELIGÊNCIA ARTIFICIAL*

${p}ia
${p}imagem

━━━━━━━━━━━━━━━

🎙️ *VOZ, TRADUÇÃO E PESQUISA*

${p}audio
${p}tradutor
${p}pesquisa

━━━━━━━━━━━━━━━

✨ *IA CRIATIVA*

${p}iahistoria
${p}iacantada
${p}iapiada
${p}iacurriculo
${p}iabio
${p}ianomebebe
${p}ianomepet
${p}ianomeloja
${p}iatatuagem
${p}iatreino
${p}iadieta
${p}iaredacao
${p}iacodigo
${p}iagiria

━━━━━━━━━━━━━━━

✨ *IA CRIATIVA 2*

${p}iapoema
${p}iarap
${p}iacarta
${p}iadesculpa
${p}iaroteiro
${p}ialegenda
${p}iahashtag
${p}iaapelido
${p}iadesafio
${p}iapergunta
${p}iafilosofia
${p}iamotivacao
${p}iaprova
${p}iaresumo
${p}iacorrecao


━━━━━━━━━━━━━━━

🤖 *IA NOVA — VIDA E TRABALHO*

${p}iaideia
${p}iaplano
${p}iarotina
${p}iaestudo
${p}iareceita
${p}iaviagem
${p}iafesta
${p}ianegocio
${p}iamarketing
${p}iavendas
${p}iaentrevista
${p}iaemail

━━━━━━━━━━━━━━━

✨ *IA NOVA — TEXTO E CRIAÇÃO*

${p}iagramatica
${p}iaexplicacao
${p}iacomparacao
${p}iaresenha
${p}iaxaveco
${p}iatitulo
${p}iaslogan
${p}iaaniversario


━━━━━━━━━━━━━━━

🤖 *IA NOVA 2*

${p}iacordel
${p}iahaiku
${p}iaconto
${p}iafabula
${p}iamito
${p}iaquiz
${p}iaxadrez
${p}iafutebol
${p}iasaude
${p}iafoco
${p}iadinheiro
${p}iainstagram

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
