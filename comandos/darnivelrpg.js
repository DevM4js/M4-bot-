// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $darnivelrpg @pessoa <qtd> (só dono): dá níveis RPG (o do
// $statusrpg, separado da patente do $nivel/$darnivel).
// Sem marcar ninguém ($darnivelrpg 50), dá pra quem mandou
// o comando (o próprio dono).
const { responder } = require('../utils/header');
const { ehDono } = require('../utils/grupo');
const r = require('../utils/rpg');
const { alvoEValor, fmt } = require('../utils/donoRpg');
module.exports = { name: 'darnivelrpg', aliases: ['addnivelrpg'], description: 'Dar níveis RPG (só dono): $darnivelrpg @pessoa <qtd> ou $darnivelrpg <qtd> pra você mesmo',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!ehDono(msg, sock)) { await responder(sock, jid, msg, 'Só o dono pode usar esse comando 👑'); return; }
  const alvo = await alvoEValor(sock, msg, args);
  if (alvo.erro) { await responder(sock, jid, msg, '👑 Use: $darnivelrpg @pessoa <quantidade>\nEx: $darnivelrpg @fulano 5\nSem marcar ninguém vai pra você mesmo: $darnivelrpg 50\nTambém vale responder a mensagem da pessoa.\n(é o nível RPG; patente do bot é $darnivel)'); return; }
  let id = null, u = null;
  for (const cand of alvo.ids) { const conta = r.get(cand); if (conta) { id = cand; u = conta; break; } }
  if (!u) { await responder(sock, jid, msg, alvo.proprio ? 'Você ainda não tem conta RPG. Cria a sua com $criarconta ⚔️' : 'Essa pessoa ainda não tem conta RPG. Ela cria com $criarconta ⚔️'); return; }
  const antes = u.level;
  u.level += Math.floor(alvo.valor);
  r.save(id, u);
  await responder(sock, jid, msg, `👑 *NÍVEL RPG ENTREGUE!*\n⚔️ +${fmt(Math.floor(alvo.valor))} nível(is) RPG ${alvo.proprio ? 'pra você mesmo' : 'pra pessoa marcada'}\nLv.${fmt(antes)} → *Lv.${fmt(u.level)}* (perfil: $statusrpg)`);
 } };
