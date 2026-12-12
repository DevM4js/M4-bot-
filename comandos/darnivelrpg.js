// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $darnivelrpg @pessoa <qtd> (só dono): dá níveis RPG (o do
// $statusrpg, separado da patente do $nivel/$darnivel).
const { responder } = require('../utils/header');
const { ehDono } = require('../utils/grupo');
const r = require('../utils/rpg');
const { alvoEValor, fmt } = require('../utils/donoRpg');
module.exports = { name: 'darnivelrpg', aliases: ['addnivelrpg'], description: 'Dar níveis RPG pra uma pessoa (só dono): $darnivelrpg @pessoa <qtd>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!ehDono(msg, sock)) { await responder(sock, jid, msg, 'Só o dono pode usar esse comando 👑'); return; }
  const alvo = await alvoEValor(sock, msg, args);
  if (alvo.erro) { await responder(sock, jid, msg, '👑 Use: $darnivelrpg @pessoa <quantidade>\nEx: $darnivelrpg @fulano 5\n(é o nível RPG; patente do bot é $darnivel)'); return; }
  let id = null, u = null;
  for (const cand of alvo.ids) { const conta = r.get(cand); if (conta) { id = cand; u = conta; break; } }
  if (!u) { await responder(sock, jid, msg, 'Essa pessoa ainda não tem conta RPG. Ela cria com $criarconta ⚔️'); return; }
  const antes = u.level;
  u.level += Math.floor(alvo.valor);
  r.save(id, u);
  await responder(sock, jid, msg, `👑 *NÍVEL RPG ENTREGUE!*\n⚔️ +${fmt(Math.floor(alvo.valor))} nível(is) RPG pra pessoa marcada\nLv.${fmt(antes)} → *Lv.${fmt(u.level)}* (perfil: $statusrpg)`);
 } };
