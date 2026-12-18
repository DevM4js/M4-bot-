// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const A = ["Thor", "Mel", "Bob", "Luna", "Max", "Amora", "Fred", "Nina", "Zeus", "Pipoca"];
const B = [", o Destruidor de Chinelos", ", a Alegria da Casa", ", o Caçador de Carteiro", ", o Comilão", ", a Sombra Fiel", ", o Terror do Quintal", ", o Abraço Ambulante", ", a Rainha do Sofá", ", o Veloz", ", o Dorminhoco Profissional"];
const sorteia = arr => arr[Math.floor(Math.random() * arr.length)];
module.exports = { name: "nomedecachorro", aliases: [], description: "Nome perfeito pro seu melhor amigo",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const opcoes = new Set();
  while (opcoes.size < 3) opcoes.add(sorteia(A) + sorteia(B));
  const lista = [...opcoes].map((n, i) => ['🥇','🥈','🥉'][i] + ' *' + n + '*').join('\n');
  await responder(sock, jid, msg, '🐶 *NOME DE CACHORRO*\n━━━━━━━━━━━━━━━\n👤 ' + nomeUsuario(msg) + ', escolhe um:\n\n' + lista + '\n\n🐶 Chama que ele vem (se tiver petisco).\n🔁 Não gostou? Manda o comando de novo!');
 } };
