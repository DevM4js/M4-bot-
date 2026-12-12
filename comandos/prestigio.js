// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $prestigio: nível 30+ vira Prestígio (volta ao nível 1, mantém
// itens/moedas, ganha bônus permanente de dano/defesa/poder).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
module.exports = { name: 'prestigio', aliases: ['prestige'], description: 'Virar Prestígio no nível 30+ do RPG',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if ((args[0] || '').toLowerCase() !== 'confirmar') {
    await responder(sock, jid, msg,
`⭐ *PRESTÍGIO*
${vida.SEP}
Seu nível RPG: ${u.level} • Prestígio atual: ${u.prestigio || 0}
Ao virar Prestígio (nível ${r.PRESTIGIO_NIVEL_MIN}+): volta pro nível 1, mantém itens, moedas e equipamentos, e ganha +10 dano, +5 defesa e +100 de poder pra sempre, por prestígio.
${u.level >= r.PRESTIGIO_NIVEL_MIN ? 'Confirma com: $prestigio confirmar' : `Faltam ${r.PRESTIGIO_NIVEL_MIN - u.level} níveis. Luta com $boss e treina com $treinar!`}`);
    return;
  }
  if (u.level < r.PRESTIGIO_NIVEL_MIN) { await responder(sock, jid, msg, `⭐ Prestígio pede nível RPG ${r.PRESTIGIO_NIVEL_MIN} e você tá no ${u.level}.`); return; }
  u.prestigio = (u.prestigio || 0) + 1;
  u.level = 1; u.xp = 0;
  const res = r.creditar(u, 5000);
  r.save(id, u);
  await responder(sock, jid, msg,
`⭐🎉 *PRESTÍGIO ${u.prestigio} ALCANÇADO!*
Você renasceu como lenda: nível 1, bônus permanente ativo e +${res.creditado.toLocaleString('pt-BR')} moedas de prêmio!
✨ Poder total: ${r.poderTotal(u)} • Vê no $statusrpg`);
 } };
