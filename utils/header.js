// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const config = require('../config');
// A marca do bot vive no codigo (comentario no topo de cada arquivo),
// nao nas mensagens: responder() manda so o texto, sem cabecalho
// e sem marca d'agua. As funcoes abaixo ficam exportadas por
// compatibilidade, mas nao sao mais usadas nas respostas.
function cabecalho() {
  return `🤖 ${config.botName}\n👑 Autor: ${config.author}`;
}
function marcaDagua() {
  const num = (config.ownerNumber || '').replace(/[^0-9]/g, '');
  let suporte = '';
  if (num) {
    const bonito = num.length === 13 ? `+${num.slice(0,2)} (${num.slice(2,4)}) ${num.slice(4,9)}-${num.slice(9)}` : `+${num}`;
    suporte = ` • Suporte: ${bonito} (wa.me/${num})`;
  }
  return `© ${config.botName} • ${config.author}${suporte}`;
}
function responder(sock, jid, msg, texto) {
  return sock.sendMessage(jid, { text: texto }, { quoted: msg });
}
function nomeUsuario(msg) {
  return msg.pushName || 'amigo(a)';
}
module.exports = { cabecalho, responder, nomeUsuario, marcaDagua };
