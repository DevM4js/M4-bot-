// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $roubar @pessoa: chance de levar parte do saldo da vítima e
// chance de ser pego e pagar multa pra ela. Cooldown de 5 min,
// proteção pra quem tem pouco saldo e o dono não pode ser roubado.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const prem = require('../utils/premium');
const { ehDonoEnv, mesmoNumero } = require('../utils/grupo');
const { normalizarJid, digitosDe } = require('../utils/identidade');
const config = require('../config');
const COOLDOWN_MS = 5 * 60 * 1000;
const SALDO_MINIMO_VITIMA = 200; // quem tá quebrado não é roubado
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'roubar', aliases: ['steal', 'assaltar'], description: 'Tentar roubar moedas de alguém: $roubar @pessoa',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const ctx = (msg.message && msg.message.extendedTextMessage && msg.message.extendedTextMessage.contextInfo) || {};
  const alvoBruto = (ctx.mentionedJid || [])[0] || ctx.participant || null;
  if (!alvoBruto) { await responder(sock, jid, msg, '🦹 Use: $roubar @pessoa\nMarca a pessoa ou responde uma mensagem dela. Cuidado: pode dar errado e você paga multa! 🚨'); return; }
  const alvo = normalizarJid(alvoBruto) || alvoBruto;
  if (alvo === id || mesmoNumero(digitosDe(alvo), digitosDe(id))) { await responder(sock, jid, msg, '😅 Roubar de si mesmo não vale, ladrão! Marca outra pessoa.'); return; }
  // Dono (números do .env) é intocável
  if (mesmoNumero(digitosDe(alvo), config.ownerNumber) || mesmoNumero(digitosDe(alvo), config.botNumber)) {
    await responder(sock, jid, msg, '👑 O dono é intocável! Tenta roubar outra pessoa 😅'); return;
  }
  const agora = Date.now();
  const falta = COOLDOWN_MS - (agora - (u.ultimoRoubo || 0));
  if (falta > 0) {
    const segTotal = Math.ceil(falta / 1000);
    const min = Math.floor(segTotal / 60), seg = segTotal % 60;
    await responder(sock, jid, msg, `⏳ Aguarde ${min}min ${String(seg).padStart(2, '0')}s para tentar novamente\n🦹 Você não pode assaltar agora: a polícia ainda tá de olho em você!`); return;
  }
  const ids = await prem.idsDaPessoa(sock, jid, alvoBruto);
  let idVitima = null, v = null;
  for (const cand of (ids.length ? ids : [alvo])) { const conta = r.get(cand); if (conta) { idVitima = cand; v = conta; break; } }
  if (!v) { await responder(sock, jid, msg, 'Essa pessoa ainda não tem conta RPG. Ela precisa criar com $criarconta ⚔️'); return; }
  if (idVitima === id) { await responder(sock, jid, msg, '😅 Roubar de si mesmo não vale, ladrão!'); return; }
  if (v.moedas < SALDO_MINIMO_VITIMA) {
    await responder(sock, jid, msg, `🛡️ A vítima está sem dinheiro na carteira (${fmt(v.moedas)} moedas) — o resto tá guardado na conta, imune a roubo.\nSó dá pra roubar quem tem pelo menos ${fmt(SALDO_MINIMO_VITIMA)} moedas na carteira.`); return;
  }
  u.ultimoRoubo = agora;
  const nomeVitima = '@' + digitosDe(alvo);
  // Classe ladino tem mais chance; nível ajuda um pouquinho
  let chance = 0.45 + Math.min(0.15, (u.level || 1) * 0.005);
  if (u.classe === 'ladino') chance += 0.15;
  if (u.classe === 'assassino') chance += 0.10;
  if (Math.random() < chance) {
    // Leva 5% a 15% da carteira, com teto pra não quebrar a vítima
    let q = Math.floor(v.moedas * (0.05 + Math.random() * 0.10));
    q = Math.max(10, Math.min(q, 5000, v.moedas - 50));
    v.moedas -= q; u.karma = (u.karma || 0) - 5;
    const res = r.creditar(u, q);
    missoes.registrar(u, 'roubar', 1);
    r.save(idVitima, v); r.save(id, u);
    await responder(sock, jid, msg,
`🦹 *ROUBO PERFEITO!* 😈
${vida.SEP}
Você furtou *${fmt(res.creditado)} moedas* de ${nomeVitima} e sumiu na noite!
💰 Seu saldo: ${fmt(u.moedas)} moedas${r.avisoTeto(res)}
⏳ Próximo roubo em 5 min.`);
  } else {
    // Pego: paga multa pra vítima (sem ficar negativo)
    let multa = Math.floor(50 + Math.random() * 150 + (u.moedas * 0.03));
    multa = Math.min(multa, u.moedas);
    u.moedas -= multa; u.karma = (u.karma || 0) - 2;
    const res = r.creditar(v, multa);
    missoes.registrar(u, 'roubar', 1);
    r.save(id, u); r.save(idVitima, v);
    await responder(sock, jid, msg,
`🚨 *PEGO NO FLAGRA!* 👮
${vida.SEP}
Alarme tocou, a polícia chegou e você pagou *${fmt(multa)} moedas* de multa pra ${nomeVitima}!
💰 Seu saldo: ${fmt(u.moedas)} moedas
⏳ Fica quieto por 5 min, ladrão 😅`);
  }
 } };
