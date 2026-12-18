// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const SEP = '━━━━━━━━━━━━━━━';
const PRECO = 4500, CD = 60 * 60000, CUSTO = 90, CUIDAR_CUSTO = 120;
const EVENTOS = [["🍕 Pedido gigante de 12 pizzas pra festa da guilda — e gorjeta generosa!", 1.5], ["🛵 Entregas da noite feitas, todo mundo de barriga cheia.", 1.0], ["⭐ Um cliente avaliou 5 estrelas e os pedidos dobraram!", 1.35]];
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function semAcento(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function reg(u, txt){ if(!Array.isArray(u.extrato)) u.extrato=[]; u.extrato.unshift({ data:new Date().toLocaleDateString('pt-BR'), txt }); u.extrato=u.extrato.slice(0,30); }
module.exports = { name: 'pizzaria', aliases: [], description: 'Pizzaria: entregue pizzas e receba gorjeta dos clientes',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '🍕 *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! ⚔️'); return; }

  const sub = semAcento(args[0]);
  const neg = u.pizzaria;
  if (!neg) {
    if (sub !== 'comprar') { await responder(sock, jid, msg, '🍕 *PIZZARIA*\n' + SEP + '\nForno a lenha aceso, massa voando e motoboy pronto pra sair voando também.\n\n💰 Preço: *' + fmt(PRECO) + ' moedas* (você tem ' + fmt(u.moedas) + ')\n🛒 Comprar: *$pizzaria comprar*'); return; }
    if (u.moedas < PRECO) { await responder(sock, jid, msg, '🍕 Faltam *' + fmt(PRECO - u.moedas) + ' moedas* pra comprar. Você tem ' + fmt(u.moedas) + ' 💸\nTrabalha com $trabalhar e volta!'); return; }
    u.moedas -= PRECO;
    u.pizzaria = { nivel: 1, ultimo: 0, boost: false, compradoEm: Date.now() };
    reg(u, '🍕 Comprou PIZZARIA -' + fmt(PRECO));
    r.save(id, u);
    await responder(sock, jid, msg, '🍕 *PIZZARIA COMPRADA!* 🎉\n' + SEP + '\nForno a lenha aceso, massa voando e motoboy pronto pra sair voando também.\n\n▶️ Ganhar moedas: *$pizzaria entregar* (a cada 60min)\n✨ Cuidar pra render +50%: *$pizzaria anunciar*\n⬆️ Subir de nível: *$pizzaria melhorar*\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'comprar') { await responder(sock, jid, msg, '🍕 Você já tem sua *PIZZARIA* (nível ' + neg.nivel + ')! Vê o status com *$pizzaria*'); return; }
  if (sub === 'anunciar') {
    if (neg.boost) { await responder(sock, jid, msg, '🍕 Já tá tudo cuidado por aqui ✨ O bônus de +50% vale no próximo *$pizzaria entregar*.'); return; }
    if (u.moedas < CUIDAR_CUSTO) { await responder(sock, jid, msg, '🍕 Cuidar custa *' + fmt(CUIDAR_CUSTO) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    u.moedas -= CUIDAR_CUSTO; neg.boost = true;
    reg(u, '🍕 Cuidado PIZZARIA -' + fmt(CUIDAR_CUSTO));
    r.save(id, u);
    await responder(sock, jid, msg, '🍕 *CUIDADO FEITO!* ✨\n' + SEP + '\nPróximo *$pizzaria entregar* rende *+50%* de moedas.\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'melhorar') {
    if (neg.nivel >= 10) { await responder(sock, jid, msg, '🍕 Sua *PIZZARIA* já tá no nível máximo (10) 👑'); return; }
    const custo = Math.round(PRECO * 0.6 * neg.nivel);
    if (u.moedas < custo) { await responder(sock, jid, msg, '🍕 Melhorar pro nível ' + (neg.nivel + 1) + ' custa *' + fmt(custo) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    u.moedas -= custo; neg.nivel++;
    reg(u, '🍕 PIZZARIA nível ' + neg.nivel + ' -' + fmt(custo));
    r.save(id, u);
    await responder(sock, jid, msg, '🍕 *PIZZARIA NÍVEL ' + neg.nivel + '!* ⬆️🎉\n' + SEP + '\nRendimento maior a cada *$pizzaria entregar*.\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'entregar') {
    const falta = CD - (Date.now() - (neg.ultimo || 0));
    if (falta > 0) { await responder(sock, jid, msg, '⏳ 🍕 Aguarde *' + missoes.tempoRestante(falta) + '* pra usar *$pizzaria entregar* de novo.'); return; }
    if (u.moedas < CUSTO) { await responder(sock, jid, msg, '🍕 Precisa de *' + fmt(CUSTO) + ' moedas* de custo e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    const ev = EVENTOS[Math.floor(Math.random() * EVENTOS.length)];
    let bruto = Math.floor((200 + Math.random() * (380 - 200)) * (1 + (neg.nivel - 1) * 0.25) * ev[1]);
    const comBoost = !!neg.boost;
    if (comBoost) bruto = Math.floor(bruto * 1.5);
    u.moedas -= CUSTO;
    const res = r.creditar(u, bruto);
    neg.ultimo = Date.now(); neg.boost = false;
    reg(u, '🍕 PIZZARIA +' + fmt(res.creditado));
    r.save(id, u); r.addXP(id, 5);
    await responder(sock, jid, msg, '🍕 *PIZZARIA*\n' + SEP + '\n' + ev[0] + '\n\n💰 Ganhou: *+' + fmt(res.creditado) + ' moedas*' + (comBoost ? ' (com bônus de cuidado ✨)' : '') + '\n🧾 Custo: -' + fmt(CUSTO) + ' moedas\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*' + r.avisoTeto(res) + '\n⏳ Próxima vez em 60min.');
    return;
  }
  const falta = CD - (Date.now() - (neg.ultimo || 0));
  const estMin = Math.floor(200 * (1 + (neg.nivel - 1) * 0.25));
  const estMax = Math.floor(380 * 1.6 * (1 + (neg.nivel - 1) * 0.25));
  await responder(sock, jid, msg, '🍕 *SUA PIZZARIA*\n' + SEP + '\nForno a lenha aceso, massa voando e motoboy pronto pra sair voando também.\n\n⭐ Nível: *' + neg.nivel + '/10*\n💰 Rendimento: ~' + fmt(estMin) + ' a ' + fmt(estMax) + ' moedas por vez\n✨ Bônus de cuidado: ' + (neg.boost ? '*ativo (+50%)*' : 'inativo') + '\n⏳ ' + (falta > 0 ? 'Aguarde *' + missoes.tempoRestante(falta) + '*' : '*Pronto pra usar!*') + '\n' + SEP + '\n▶️ *$pizzaria entregar* • ✨ *$pizzaria anunciar* (' + fmt(CUIDAR_CUSTO) + ') • ⬆️ *$pizzaria melhorar*');
 } };
