// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const A = ["Mingau", "Simba", "Luna", "Frajola", "Chico", "Nina", "Tom", "Mel", "Bento", "Amora"];
const B = [", o Destruidor de Sofás", ", a Rainha da Casa", ", o Caçador de Meias", ", o Dorminhoco", ", a Fiscal de Banheiro", ", o Terror das 3h da manhã", ", a Dona da Cama", ", o Julgador Silencioso", ", o Ladrão de Frango", ", a Sombra Elegante"];
const sorteia = arr => arr[Math.floor(Math.random() * arr.length)];
module.exports = { name: "nomedegato", aliases: [], description: "Nome perfeito pro seu felino",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const opcoes = new Set();
  while (opcoes.size < 3) opcoes.add(sorteia(A) + sorteia(B));
  const lista = [...opcoes].map((n, i) => ['🥇','🥈','🥉'][i] + ' *' + n + '*').join('\n');
  await responder(sock, jid, msg, '🐱 *NOME DE GATO*\n━━━━━━━━━━━━━━━\n👤 ' + nomeUsuario(msg) + ', escolhe um:\n\n' + lista + '\n\n🐱 Ele vai ignorar o nome, mas com estilo.\n🔁 Não gostou? Manda o comando de novo!');
 } };
