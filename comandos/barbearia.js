// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const SEP = '━━━━━━━━━━━━━━━';
const PRECO = 2500, CD = 40 * 60000, CUSTO = 30, CUIDAR_CUSTO = 50;
const EVENTOS = [["✂️ O chefão da masmorra veio aparar a barba e pagou em dobro!", 1.45], ["💈 Dia cheio de cortes degradê e barbas alinhadas.", 1.0], ["👑 Um nobre passou pra se arrumar pro baile e deixou gorjeta de rei!", 1.6]];
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function semAcento(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function reg(u, txt){ if(!Array.isArray(u.extrato)) u.extrato=[]; u.extrato.unshift({ data:new Date().toLocaleDateString('pt-BR'), txt }); u.extrato=u.extrato.slice(0,30); }
module.exports = { name: 'barbearia', aliases: [], description: 'Barbearia: corte, barba e resenha com os clientes',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '💈 *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! ⚔️'); return; }

  const sub = semAcento(args[0]);
  const neg = u.barbearia;
  if (!neg) {
    if (sub !== 'comprar') { await responder(sock, jid, msg, '💈 *BARBEARIA*\n' + SEP + '\nNavalha afiada, toalha quente e a melhor resenha da vila na cadeira.\n\n💰 Preço: *' + fmt(PRECO) + ' moedas* (você tem ' + fmt(u.moedas) + ')\n🛒 Comprar: *$barbearia comprar*'); return; }
    if (u.moedas < PRECO) { await responder(sock, jid, msg, '💈 Faltam *' + fmt(PRECO - u.moedas) + ' moedas* pra comprar. Você tem ' + fmt(u.moedas) + ' 💸\nTrabalha com $trabalhar e volta!'); return; }
    u.moedas -= PRECO;
    u.barbearia = { nivel: 1, ultimo: 0, boost: false, compradoEm: Date.now() };
    reg(u, '💈 Comprou BARBEARIA -' + fmt(PRECO));
    r.save(id, u);
    await responder(sock, jid, msg, '💈 *BARBEARIA COMPRADA!* 🎉\n' + SEP + '\nNavalha afiada, toalha quente e a melhor resenha da vila na cadeira.\n\n▶️ Ganhar moedas: *$barbearia atender* (a cada 40min)\n✨ Cuidar pra render +50%: *$barbearia afiar*\n⬆️ Subir de nível: *$barbearia melhorar*\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'comprar') { await responder(sock, jid, msg, '💈 Você já tem sua *BARBEARIA* (nível ' + neg.nivel + ')! Vê o status com *$barbearia*'); return; }
  if (sub === 'afiar') {
    if (neg.boost) { await responder(sock, jid, msg, '💈 Já tá tudo cuidado por aqui ✨ O bônus de +50% vale no próximo *$barbearia atender*.'); return; }
    if (u.moedas < CUIDAR_CUSTO) { await responder(sock, jid, msg, '💈 Cuidar custa *' + fmt(CUIDAR_CUSTO) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    u.moedas -= CUIDAR_CUSTO; neg.boost = true;
    reg(u, '💈 Cuidado BARBEARIA -' + fmt(CUIDAR_CUSTO));
    r.save(id, u);
    await responder(sock, jid, msg, '💈 *CUIDADO FEITO!* ✨\n' + SEP + '\nPróximo *$barbearia atender* rende *+50%* de moedas.\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'melhorar') {
    if (neg.nivel >= 10) { await responder(sock, jid, msg, '💈 Sua *BARBEARIA* já tá no nível máximo (10) 👑'); return; }
    const custo = Math.round(PRECO * 0.6 * neg.nivel);
    if (u.moedas < custo) { await responder(sock, jid, msg, '💈 Melhorar pro nível ' + (neg.nivel + 1) + ' custa *' + fmt(custo) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    u.moedas -= custo; neg.nivel++;
    reg(u, '💈 BARBEARIA nível ' + neg.nivel + ' -' + fmt(custo));
    r.save(id, u);
    await responder(sock, jid, msg, '💈 *BARBEARIA NÍVEL ' + neg.nivel + '!* ⬆️🎉\n' + SEP + '\nRendimento maior a cada *$barbearia atender*.\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
    return;
  }
  if (sub === 'atender') {
    const falta = CD - (Date.now() - (neg.ultimo || 0));
    if (falta > 0) { await responder(sock, jid, msg, '⏳ 💈 Aguarde *' + missoes.tempoRestante(falta) + '* pra usar *$barbearia atender* de novo.'); return; }
    if (u.moedas < CUSTO) { await responder(sock, jid, msg, '💈 Precisa de *' + fmt(CUSTO) + ' moedas* de custo e você tem ' + fmt(u.moedas) + ' 💸'); return; }
    const ev = EVENTOS[Math.floor(Math.random() * EVENTOS.length)];
    let bruto = Math.floor((130 + Math.random() * (240 - 130)) * (1 + (neg.nivel - 1) * 0.25) * ev[1]);
    const comBoost = !!neg.boost;
    if (comBoost) bruto = Math.floor(bruto * 1.5);
    u.moedas -= CUSTO;
    const res = r.creditar(u, bruto);
    neg.ultimo = Date.now(); neg.boost = false;
    reg(u, '💈 BARBEARIA +' + fmt(res.creditado));
    r.save(id, u); r.addXP(id, 5);
    await responder(sock, jid, msg, '💈 *BARBEARIA*\n' + SEP + '\n' + ev[0] + '\n\n💰 Ganhou: *+' + fmt(res.creditado) + ' moedas*' + (comBoost ? ' (com bônus de cuidado ✨)' : '') + '\n🧾 Custo: -' + fmt(CUSTO) + ' moedas\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*' + r.avisoTeto(res) + '\n⏳ Próxima vez em 40min.');
    return;
  }
  const falta = CD - (Date.now() - (neg.ultimo || 0));
  const estMin = Math.floor(130 * (1 + (neg.nivel - 1) * 0.25));
  const estMax = Math.floor(240 * 1.6 * (1 + (neg.nivel - 1) * 0.25));
  await responder(sock, jid, msg, '💈 *SUA BARBEARIA*\n' + SEP + '\nNavalha afiada, toalha quente e a melhor resenha da vila na cadeira.\n\n⭐ Nível: *' + neg.nivel + '/10*\n💰 Rendimento: ~' + fmt(estMin) + ' a ' + fmt(estMax) + ' moedas por vez\n✨ Bônus de cuidado: ' + (neg.boost ? '*ativo (+50%)*' : 'inativo') + '\n⏳ ' + (falta > 0 ? 'Aguarde *' + missoes.tempoRestante(falta) + '*' : '*Pronto pra usar!*') + '\n' + SEP + '\n▶️ *$barbearia atender* • ✨ *$barbearia afiar* (' + fmt(CUIDAR_CUSTO) + ') • ⬆️ *$barbearia melhorar*');
 } };
