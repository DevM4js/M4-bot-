// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu limpo: secoes com divisoria e linha pulada, so o nome
// do comando em cada linha, facil de ler no celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 👑 MENU DO DONO 』━━━╮

Só o dono do bot usa.

💰 *ALUGUEL DOS GRUPOS*

${p}addaluguel
${p}delaluguel
${p}aluguel

━━━━━━━━━━━━━━━

⚡ *NÍVEL E DINHEIRO*

${p}darnivel
${p}darnivelrpg
${p}tirarnivel
${p}dar
${p}tirardinheiro

━━━━━━━━━━━━━━━

💎 *VIP*

${p}vipbot
${p}tirarvipbot
${p}vipgp
${p}tirarvipgp
${p}addvip
${p}tirarvip
${p}destravar18
${p}midia18

━━━━━━━━━━━━━━━

🛡️ *CONTROLE DOS GRUPOS*

${p}criargrupo
${p}sairgrupo
${p}bloqueargrupo
${p}desbloqueargrupo
${p}ban
${p}promover
${p}seradm
${p}rebaixar
${p}antilink

━━━━━━━━━━━━━━━

🤖 *CONFIGURAÇÃO DO BOT*

${p}adddono
${p}setprefixo
${p}mudarnome
${p}setprefixomsg
${p}personalidade
${p}conversa
${p}ftmenu
${p}resetrank
${p}gerarlid
${p}apis
${p}diagnosticoapi
${p}mudarapi
${p}antipv
${p}atualizar

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
