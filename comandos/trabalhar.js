// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
module.exports = { name: 'trabalhar', aliases: [], description: 'Trabalhar e ganhar moedas (sobe Working)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora = Date.now();
  const falta = 60000 - (agora - (u.ultimoTrabalho || 0));
  if (falta > 0) { await responder(sock, jid, msg, `⏳ Aguarde ${missoes.tempoRestante(falta)} para trabalhar novamente`); return; }
  let g = 20 + Math.floor(Math.random() * 30);
  if (u.emprego) g += 10;
  const skill = r.ganharHabilidade(u, 'working', 10);
  g += Math.min(30, (skill.nivel - 1) * 2); // Working alto paga melhor
  const res = r.creditar(u, g);
  u.ultimoTrabalho = agora;
  missoes.registrar(u, 'trabalhar', 1);
  r.save(id, u);
  r.addXP(id, 10);
  await responder(sock, jid, msg, `💼 Você trabalhou${u.emprego ? ` como ${u.emprego}` : ''} e ganhou *${res.creditado} moedas*! +10 XP\n💼 Working nível ${skill.nivel}${skill.subiu ? ' (subiu! 🎉)' : ''}${r.avisoTeto(res)}`);
 } };
