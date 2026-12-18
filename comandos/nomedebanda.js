// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const A = ["Os Lobos ", "As Panteras ", "Garagem ", "Noite ", "Som ", "Reis ", "Filhos ", "Turma ", "Coração ", "Estrada "];
const B = ["da Madrugada", "do Beco", "Elétrica", "Sem Lei", "do Quintal", "da Esquina", "Perdida", "de Neon", "do Bar do Zé", "Infinita"];
const sorteia = arr => arr[Math.floor(Math.random() * arr.length)];
module.exports = { name: "nomedebanda", aliases: [], description: "Nome de banda pronto pra estourar",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const opcoes = new Set();
  while (opcoes.size < 3) opcoes.add(sorteia(A) + sorteia(B));
  const lista = [...opcoes].map((n, i) => ['🥇','🥈','🥉'][i] + ' *' + n + '*').join('\n');
  await responder(sock, jid, msg, '🎸 *NOME DE BANDA*\n━━━━━━━━━━━━━━━\n👤 ' + nomeUsuario(msg) + ', escolhe um:\n\n' + lista + '\n\n🎸 Primeiro show quando?\n🔁 Não gostou? Manda o comando de novo!');
 } };
