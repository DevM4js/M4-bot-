// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const SEP = '━━━━━━━━━━━━━━━';
const PRECO = 900, CD = 90 * 60000, CUSTO = 25, CUIDAR_CUSTO = 35;
const EVENTOS = [["🐠 Um betta de cor rara nasceu e o colecionador pagou uma fortuna!", 1.5], ["🫧 Venda normal de guppys pra loja de aquarismo da cidade.", 1.0], ["🌿 As plantas aquáticas cresceram tanto que você vendeu mudas também!", 1.3]];
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function semAcento(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function reg(u, txt){ if(!Array.isArray(u.extrato)) u.extrato=[]; u.extrato.unshift({ data:new Date().toLocaleDateString('pt-BR'), txt }); u.extrato=u.extrato.slice(0,30); }
module.exports = { name: 'aquario', aliases: [], description: 'Aquário de peixes ornamentais: crie e venda peixinhos',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '🐠 *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! ⚔️'); return; }

  const sub = semAcento(args[0]);
  const neg = u.aquario;
  if (!neg) {
    if (sub !== 'comprar') { await responder(sock, jid, msg, '🐠 *AQUÁRIO*\n' + SEP + '\nGuppys coloridos, bettas bravinhos e plantinhas balançando na água cristalina.\n\n💰 Preço: *' + fmt(PRECO) + ' moedas* (você tem ' + fmt(u.moedas) + ')\n🛒 Comprar: *$aquario comprar*'); return; }
    if (u.moedas < PRECO) { await responder(sock, jid, msg, '🐠 Faltam *' + fmt(PRECO - u.moedas) + ' moedas* pra comprar. Você tem ' + fmt(u.moedas) + ' 💸\nTrabalha com $trabalhar e volta!'); return; }
    u.moedas -= PRECO;
    u.aquario = { nivel: 1, ultimo: 0, boost: false, compradoEm: Date.now() };
    reg(u, '🐠 Comprou AQUÁRIO -' + fmt(PRECO));
    r.save(id, u);
    await responder(sock, jid, msg, '🐠 *AQUÁRIO COMPRADO!* 🎉\n' + SEP + '\nGuppys coloridos, bettas bravinhos e plantinhas balançando na água cristalina.\n\n▶️ Ganhar moedas: *$aquario vender* (a cada 90min)\n✨ Cuidar pra render +50%: *$aquario limpar*\n⬆️ Subir de nível: *$aquario melhorar*\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'comprar') { await responder(sock, jid, msg, '🐠 Você já tem seu *AQUÁRIO* (nível ' + neg.nivel + ')! Vê o status com *$aquario*'); return; }
  if (sub === 'limpar') {
    if (neg.boost) { await responder(sock, jid, msg, '🐠 Já tá tudo cuidado por aqui ✨ O bônus de +50% vale no próximo *$aquario vender*.'); return; }
    if (u.moedas < CUIDAR_CUSTO) { await responder(sock, jid, msg, '🐠 Cuidar custa *' + fmt(CUIDAR_CUSTO) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    u.moedas -= CUIDAR_CUSTO; neg.boost = true;
    reg(u, '🐠 Cuidado AQUÁRIO -' + fmt(CUIDAR_CUSTO));
    r.save(id, u);
    await responder(sock, jid, msg, '🐠 *CUIDADO FEITO!* ✨\n' + SEP + '\nPróximo *$aquario vender* rende *+50%* de moedas.\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'melhorar') {
    if (neg.nivel >= 10) { await responder(sock, jid, msg, '🐠 Seu *AQUÁRIO* já tá no nível máximo (10) 👑'); return; }
    const custo = Math.round(PRECO * 0.6 * neg.nivel);
    if (u.moedas < custo) { await responder(sock, jid, msg, '🐠 Melhorar pro nível ' + (neg.nivel + 1) + ' custa *' + fmt(custo) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    u.moedas -= custo; neg.nivel++;
    reg(u, '🐠 AQUÁRIO nível ' + neg.nivel + ' -' + fmt(custo));
    r.save(id, u);
    await responder(sock, jid, msg, '🐠 *AQUÁRIO NÍVEL ' + neg.nivel + '!* ⬆️🎉\n' + SEP + '\nRendimento maior a cada *$aquario vender*.\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'vender') {
    const falta = CD - (Date.now() - (neg.ultimo || 0));
    if (falta > 0) { await responder(sock, jid, msg, '⏳ 🐠 Aguarde *' + missoes.tempoRestante(falta) + '* pra usar *$aquario vender* de novo.'); return; }
    if (u.moedas < CUSTO) { await responder(sock, jid, msg, '🐠 Precisa de *' + fmt(CUSTO) + ' moedas* de custo e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    const ev = EVENTOS[Math.floor(Math.random() * EVENTOS.length)];
    let bruto = Math.floor((70 + Math.random() * (140 - 70)) * (1 + (neg.nivel - 1) * 0.25) * ev[1]);
    const comBoost = !!neg.boost;
    if (comBoost) bruto = Math.floor(bruto * 1.5);
    u.moedas -= CUSTO;
    const res = r.creditar(u, bruto);
    neg.ultimo = Date.now(); neg.boost = false;
    reg(u, '🐠 AQUÁRIO +' + fmt(res.creditado));
    r.save(id, u); r.addXP(id, 5);
    await responder(sock, jid, msg, '🐠 *AQUÁRIO*\n' + SEP + '\n' + ev[0] + '\n\n💰 Ganhou: *+' + fmt(res.creditado) + ' moedas*' + (comBoost ? ' (com bônus de cuidado ✨)' : '') + '\n🧾 Custo: -' + fmt(CUSTO) + ' moedas\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*' + r.avisoTeto(res) + '\n⏳ Próxima vez em 90min.');
    return;
  }
  const falta = CD - (Date.now() - (neg.ultimo || 0));
  const estMin = Math.floor(70 * (1 + (neg.nivel - 1) * 0.25));
  const estMax = Math.floor(140 * 1.6 * (1 + (neg.nivel - 1) * 0.25));
  await responder(sock, jid, msg, '🐠 *SEU AQUÁRIO*\n' + SEP + '\nGuppys coloridos, bettas bravinhos e plantinhas balançando na água cristalina.\n\n⭐ Nível: *' + neg.nivel + '/10*\n💰 Rendimento: ~' + fmt(estMin) + ' a ' + fmt(estMax) + ' moedas por vez\n✨ Bônus de cuidado: ' + (neg.boost ? '*ativo (+50%)*' : 'inativo') + '\n⏳ ' + (falta > 0 ? 'Aguarde *' + missoes.tempoRestante(falta) + '*' : '*Pronto pra usar!*') + '\n' + SEP + '\n▶️ *$aquario vender* • ✨ *$aquario limpar* (' + fmt(CUIDAR_CUSTO) + ') • ⬆️ *$aquario melhorar*');
 } };
