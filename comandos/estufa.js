// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const SEP = '━━━━━━━━━━━━━━━';
const PRECO = 1800, CD = 120 * 60000, CUSTO = 40, CUIDAR_CUSTO = 60;
const EVENTOS = [["🍅 A safra de tomate cereja saiu perfeita e o restaurante da vila comprou tudo!", 1.3], ["🌱 Colheita normal da estufa, caixas cheias e cheiro de manjericão no ar.", 1.0], ["🍓 Os morangos hidropônicos viraram febre na feira!", 1.45]];
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function semAcento(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function reg(u, txt){ if(!Array.isArray(u.extrato)) u.extrato=[]; u.extrato.unshift({ data:new Date().toLocaleDateString('pt-BR'), txt }); u.extrato=u.extrato.slice(0,30); }
module.exports = { name: 'estufa', aliases: [], description: 'Estufa na fazenda: colheita protegida que rende moedas',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '🌿 *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! ⚔️'); return; }
  if (!u.fazenda) { await responder(sock, jid, msg, '🌿 *ESTUFA*\n' + SEP + '\nA estufa fica dentro da fazenda! Compra o terreno com *$comprarterreno* e a fazenda com *$comprarfazenda* primeiro 🚜'); return; }

  const sub = semAcento(args[0]);
  const neg = u.estufa;
  if (!neg) {
    if (sub !== 'comprar') { await responder(sock, jid, msg, '🌿 *ESTUFA*\n' + SEP + '\nTomate cereja, morango hidropônico e ervas finas crescendo sem depender do tempo lá fora.\n\n💰 Preço: *' + fmt(PRECO) + ' moedas* (você tem ' + fmt(u.moedas) + ')\n🛒 Comprar: *$estufa comprar*'); return; }
    if (u.moedas < PRECO) { await responder(sock, jid, msg, '🌿 Faltam *' + fmt(PRECO - u.moedas) + ' moedas* pra comprar. Você tem ' + fmt(u.moedas) + ' 💸\nTrabalha com $trabalhar e volta!'); return; }
    u.moedas -= PRECO;
    u.estufa = { nivel: 1, ultimo: 0, boost: false, compradoEm: Date.now() };
    reg(u, '🌿 Comprou ESTUFA -' + fmt(PRECO));
    r.save(id, u);
    await responder(sock, jid, msg, '🌿 *ESTUFA COMPRADA!* 🎉\n' + SEP + '\nTomate cereja, morango hidropônico e ervas finas crescendo sem depender do tempo lá fora.\n\n▶️ Ganhar moedas: *$estufa colher* (a cada 120min)\n✨ Cuidar pra render +50%: *$estufa iluminar*\n⬆️ Subir de nível: *$estufa melhorar*\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'comprar') { await responder(sock, jid, msg, '🌿 Você já tem sua *ESTUFA* (nível ' + neg.nivel + ')! Vê o status com *$estufa*'); return; }
  if (sub === 'iluminar') {
    if (neg.boost) { await responder(sock, jid, msg, '🌿 Já tá tudo cuidado por aqui ✨ O bônus de +50% vale no próximo *$estufa colher*.'); return; }
    if (u.moedas < CUIDAR_CUSTO) { await responder(sock, jid, msg, '🌿 Cuidar custa *' + fmt(CUIDAR_CUSTO) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    u.moedas -= CUIDAR_CUSTO; neg.boost = true;
    reg(u, '🌿 Cuidado ESTUFA -' + fmt(CUIDAR_CUSTO));
    r.save(id, u);
    await responder(sock, jid, msg, '🌿 *CUIDADO FEITO!* ✨\n' + SEP + '\nPróximo *$estufa colher* rende *+50%* de moedas.\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'melhorar') {
    if (neg.nivel >= 10) { await responder(sock, jid, msg, '🌿 Sua *ESTUFA* já tá no nível máximo (10) 👑'); return; }
    const custo = Math.round(PRECO * 0.6 * neg.nivel);
    if (u.moedas < custo) { await responder(sock, jid, msg, '🌿 Melhorar pro nível ' + (neg.nivel + 1) + ' custa *' + fmt(custo) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    u.moedas -= custo; neg.nivel++;
    reg(u, '🌿 ESTUFA nível ' + neg.nivel + ' -' + fmt(custo));
    r.save(id, u);
    await responder(sock, jid, msg, '🌿 *ESTUFA NÍVEL ' + neg.nivel + '!* ⬆️🎉\n' + SEP + '\nRendimento maior a cada *$estufa colher*.\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'colher') {
    const falta = CD - (Date.now() - (neg.ultimo || 0));
    if (falta > 0) { await responder(sock, jid, msg, '⏳ 🌿 Aguarde *' + missoes.tempoRestante(falta) + '* pra usar *$estufa colher* de novo.'); return; }
    if (u.moedas < CUSTO) { await responder(sock, jid, msg, '🌿 Precisa de *' + fmt(CUSTO) + ' moedas* de custo e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    const ev = EVENTOS[Math.floor(Math.random() * EVENTOS.length)];
    let bruto = Math.floor((90 + Math.random() * (160 - 90)) * (1 + (neg.nivel - 1) * 0.25) * ev[1]);
    const comBoost = !!neg.boost;
    if (comBoost) bruto = Math.floor(bruto * 1.5);
    u.moedas -= CUSTO;
    const res = r.creditar(u, bruto);
    neg.ultimo = Date.now(); neg.boost = false;
    reg(u, '🌿 ESTUFA +' + fmt(res.creditado));
    r.save(id, u); r.addXP(id, 5);
    await responder(sock, jid, msg, '🌿 *ESTUFA*\n' + SEP + '\n' + ev[0] + '\n\n💰 Ganhou: *+' + fmt(res.creditado) + ' moedas*' + (comBoost ? ' (com bônus de cuidado ✨)' : '') + '\n🧾 Custo: -' + fmt(CUSTO) + ' moedas\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*' + r.avisoTeto(res) + '\n⏳ Próxima vez em 120min.');
    return;
  }
  const falta = CD - (Date.now() - (neg.ultimo || 0));
  const estMin = Math.floor(90 * (1 + (neg.nivel - 1) * 0.25));
  const estMax = Math.floor(160 * 1.6 * (1 + (neg.nivel - 1) * 0.25));
  await responder(sock, jid, msg, '🌿 *SUA ESTUFA*\n' + SEP + '\nTomate cereja, morango hidropônico e ervas finas crescendo sem depender do tempo lá fora.\n\n⭐ Nível: *' + neg.nivel + '/10*\n💰 Rendimento: ~' + fmt(estMin) + ' a ' + fmt(estMax) + ' moedas por vez\n✨ Bônus de cuidado: ' + (neg.boost ? '*ativo (+50%)*' : 'inativo') + '\n⏳ ' + (falta > 0 ? 'Aguarde *' + missoes.tempoRestante(falta) + '*' : '*Pronto pra usar!*') + '\n' + SEP + '\n▶️ *$estufa colher* • ✨ *$estufa iluminar* (' + fmt(CUIDAR_CUSTO) + ') • ⬆️ *$estufa melhorar*');
 } };
