// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const A = ["Falcão", "Lobo", "Sombra", "Trovão", "Águia", "Pantera", "Corvo", "Tigre", "Fantasma", "Relâmpago"];
const B = ["Negro", "Silencioso", "da Noite", "de Aço", "Veloz", "Sombrio", "Dourado", "do Norte", "Invencível", "Secreto"];
const sorteia = arr => arr[Math.floor(Math.random() * arr.length)];
module.exports = { name: "codinome", aliases: [], description: "Codinome de agente secreto pra você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const opcoes = new Set();
  while (opcoes.size < 3) opcoes.add(sorteia(A) + sorteia(B));
  const lista = [...opcoes].map((n, i) => ['🥇','🥈','🥉'][i] + ' *' + n + '*').join('\n');
  await responder(sock, jid, msg, '🕵️ *SEU CODINOME SECRETO*\n━━━━━━━━━━━━━━━\n👤 ' + nomeUsuario(msg) + ', escolhe um:\n\n' + lista + '\n\n🕵️ Use com responsabilidade, agente.\n🔁 Não gostou? Manda o comando de novo!');
 } };
