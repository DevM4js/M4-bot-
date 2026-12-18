// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const A = ["Luna", "Kaique", "Valentina", "Enzo", "Maya", "Ravi", "Alice", "Theo", "Isis", "Dante"];
const B = ["Star", "Luz", "Reis", "Prado", "Vega", "Montes", "Rios", "Alves", "Céu", "Maré"];
const sorteia = arr => arr[Math.floor(Math.random() * arr.length)];
module.exports = { name: "nomeartistico", aliases: [], description: "Nome de palco pra sua carreira decolar",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const opcoes = new Set();
  while (opcoes.size < 3) opcoes.add(sorteia(A) + sorteia(B));
  const lista = [...opcoes].map((n, i) => ['🥇','🥈','🥉'][i] + ' *' + n + '*').join('\n');
  await responder(sock, jid, msg, '🎤 *SEU NOME ARTÍSTICO*\n━━━━━━━━━━━━━━━\n👤 ' + nomeUsuario(msg) + ', escolhe um:\n\n' + lista + '\n\n🎤 Já imagina no cartaz do show?\n🔁 Não gostou? Manda o comando de novo!');
 } };
