// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const A = ["Zor", "Kel", "Vor", "Nyx", "Astra", "Orin", "Thal", "Eris", "Kova", "Lun"];
const B = ["ath", " Prime", "ion", "ara", "ek", "ovia", "ius", "ara-9", "on", "is"];
const sorteia = arr => arr[Math.floor(Math.random() * arr.length)];
module.exports = { name: "nomedeplaneta", aliases: [], description: "Um planeta novo descoberto por você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const opcoes = new Set();
  while (opcoes.size < 3) opcoes.add(sorteia(A) + sorteia(B));
  const lista = [...opcoes].map((n, i) => ['🥇','🥈','🥉'][i] + ' *' + n + '*').join('\n');
  await responder(sock, jid, msg, '🪐 *NOME DE PLANETA*\n━━━━━━━━━━━━━━━\n👤 ' + nomeUsuario(msg) + ', escolhe um:\n\n' + lista + '\n\n🪐 Registrado em seu nome na galáxia.\n🔁 Não gostou? Manda o comando de novo!');
 } };
