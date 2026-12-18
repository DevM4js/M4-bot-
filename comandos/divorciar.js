// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $divorciar / $terminar: termina o casamento ou o namoro dos dois
// lados e limpa o status (relacionamento volta a solteiro).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const namoro = require('../utils/namoro');

module.exports = { name: 'divorciar', aliases: ['divorcio', 'terminar'], description: 'Termina o casamento ou namoro: $divorciar ou $terminar',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u: eu } = r.resolverConta(msg, sock);
  if (!eu) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const era = namoro.terminar(id, eu);
  if (!era) { await responder(sock, jid, msg, '💔 Você não está casado(a) nem namorando. Status: solteiro(a) 😄'); return; }
  await responder(sock, jid, msg, era === 'casamento'
    ? '💔 Você se divorciou. Cada um segue sua vida... Status: solteiro(a).'
    : '💔 Você terminou o namoro. Cada um segue sua vida... Status: solteiro(a).');
 } };
