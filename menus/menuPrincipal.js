// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu principal: informações de quem está usando (User, Número, VIP
// e Nível, sempre da pessoa que mandou o comando) e a lista de menus.
// Cada submenu é uma mensagem só, dividida por linhas divisórias.
// Padrão visual novo: espaçado, separador e linha pulada, sem barrinha.
const config = require('../config');
const { ehVip, patenteDono } = require('../utils/grupo');
const nv = require('../utils/nivel');
const { idDoRemetente, digitosDe } = require('../utils/identidade');
function blocoUsuario(msg, sock) {
  const nome = msg.pushName || 'amigo(a)';
  // Identidade real de quem mandou o comando. Sem ela, mostra o
  // padrao (Bronze Lv.1) em vez do nivel acumulado no JID do grupo.
  const id = idDoRemetente(msg, sock);
  const numero = id ? digitosDe(id) : 'não identificado';
  const vip = ehVip(sock, msg) ? 'SIM ✅' : 'NÃO ❌';
  const esp = patenteDono(sock, msg);
  const n = id ? nv.get(id) : { rank: nv.rankDe(1), level: 1 };
  const nivel = esp ? `${esp.emoji} ${esp.nome} Lv.${esp.level}` : `${n.rank.emoji} ${n.rank.nome} Lv.${n.level}`;
  return `👤 User: ${nome}\n📱 Número: ${numero}\n👑 VIP: ${vip}\n⚡ Nível: ${nivel}`;
}
let totalComandos = null;
function contarComandos() {
  if (totalComandos === null) {
    try { totalComandos = require('fs').readdirSync(require('path').join(__dirname, '..', 'comandos')).filter(f => f.endsWith('.js')).length; }
    catch (e) { totalComandos = 0; }
  }
  return totalComandos;
}
function texto(msg, sock) {
  const p = config.prefix;
  return `╭━━━『 ☠️ ${config.botName} ☠️ 』━━━╮

${blocoUsuario(msg, sock)}

━━━━━━━━━━━━━━━

📋 *MENUS*
📦 ${contarComandos()} comandos no total
Manda o comando pra abrir:

🎮 Brincadeiras
${p}menuplay

📥 Download
${p}menudown

🤖 IA
${p}menuia

⚔️ RPG
${p}menurpg

🛠️ Ferramentas
${p}ferramentas

🌐 Geral
${p}menugeral

🛡️ ADM
${p}menuadm

👑 Dono
${p}menudono

🔞 Menu 18 👑 VIP
${p}menu18

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`;
}
module.exports = { texto, blocoUsuario };
