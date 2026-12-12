// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const textos = ['🎣 Você pescou um peixe enorme no rio!', '🎣 Sua isca atraiu um peixe dourado raro!', '🎣 Você pescou vários peixes e vendeu no mercado!', '🎣 Depois de esperar, o peixe mordeu a isca!'];
module.exports = { name: 'pescar', aliases: ['fish'], description: 'Pescar e ganhar moedas (sobe Fishing, espera 5 min)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora = Date.now();
  const falta = 300000 - (agora - (u.ultimoPescar || 0));
  if (falta > 0) { await responder(sock, jid, msg, `⏳ Aguarde ${missoes.tempoRestante(falta)} para pescar novamente`); return; }
  const vara = r.itemPorId(u.equipado && u.equipado.vara);
  const varaOk = vara && u.inventario.includes(vara.id) && !r.itemQuebrado(u, vara) ? vara : null;
  const skill = r.ganharHabilidade(u, 'fishing', varaOk ? 10 + varaOk.poder * 2 : 10);
  let g = 10 + Math.floor(Math.random() * 41) + Math.min(30, (skill.nivel - 1) * 2) + (varaOk ? varaOk.poder * 8 : 0);
  const res = r.creditar(u, g);
  u.ultimoPescar = agora;
  missoes.registrar(u, 'pescar', 1);
  let extra = '';
  if (Math.random() < 0.6) { u.inventario.push('peixe'); extra = '\n🎣 Você guardou 1x peixe! (serve pra $cozinhar)'; }
  const quebrados = varaOk ? r.gastarDurabilidade(u, ['vara'], 1) : [];
  r.save(id, u);
  const depois = r.addXP(id, 10);
  await responder(sock, jid, msg, `${textos[Math.floor(Math.random() * textos.length)]}\n+${res.creditado} moedas! +10 XP\n🎣 Fishing nível ${skill.nivel}${skill.subiu ? ' (subiu! 🎉)' : ''}\n👛 Carteira: ${(depois || u).moedas} moedas.${extra}${r.avisoTeto(res)}${r.avisoQuebrados(quebrados)}`);
 } };
