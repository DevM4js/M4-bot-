// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu VIP no padrão visual novo: espaçado, separador e linha pulada.
const config = require('../config');
function texto(msg, sock){
  const p = config.prefix;
  const { ehVip } = require('../utils/grupo');
  const s = ehVip(sock, msg) ? 'SIM ✅' : 'NÃO ❌';
  return `╭━━━『 💎 MENU VIP 』━━━╮

👑 Você é VIP? ${s}
VIP tem prioridade e
comandos exclusivos.

━━━━━━━━━━━━━━━

💎 *COMANDOS VIP*

${p}premium
${p}menu18
${p}vipbot
${p}vipgp
${p}addpremium
${p}removepremium

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`;
}
module.exports = { texto };
