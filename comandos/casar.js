// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $casar @pessoa: só depois de 1 DIA de namoro com aquela pessoa.
// Manda o painel de pedido de casamento e a pessoa responde só
// "sim" ou "não", sem prefixo (só quem recebeu pode responder).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const prem = require('../utils/premium');
const namoro = require('../utils/namoro');
const { jidMarcado, resolverJidPessoa } = require('../utils/mencao');
const { idDoRemetente, digitosDe, mesmoNumeroDigitos } = require('../utils/identidade');

module.exports = { name: 'casar', aliases: ['casamento'], description: 'Pede em casamento quem você namora há 1 dia ou mais: $casar @pessoa',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const marcado = jidMarcado(msg);
  if (!marcado) { await responder(sock, jid, msg, '💍 Use: $casar @pessoa\nMarca quem você namora e quer pedir em casamento!'); return; }
  const { id, u: eu } = r.resolverConta(msg, sock);
  if (!eu) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const idsOutro = await prem.idsDaPessoa(sock, jid, marcado);
  const { id: idOutro, u: outro } = r.contaDeIds(idsOutro);
  if (idOutro === id || (id && idOutro && mesmoNumeroDigitos(digitosDe(id), digitosDe(idOutro)))) {
    await responder(sock, jid, msg, '😅 Casar consigo mesmo não vale!'); return;
  }
  if (eu.conjuge) { await responder(sock, jid, msg, '💍 Você já é casado(a)! Pra casar de novo, primeiro $divorciar.'); return; }
  if (!outro) { await responder(sock, jid, msg, '😅 Essa pessoa ainda não tem conta. Ela precisa criar com $criarconta.'); return; }
  if (outro.conjuge) { await responder(sock, jid, msg, '💍 Essa pessoa já é casada com outra pessoa!'); return; }
  if (eu.namoro !== idOutro || outro.namoro !== id) {
    if (eu.namoro) await responder(sock, jid, msg, '💞 Você namora outra pessoa! Só dá pra casar com quem você está namorando. Confere com $relacionamento');
    else await responder(sock, jid, msg, '💞 Vocês precisam namorar primeiro! Pede com $namorar @pessoa e, depois de 1 dia de namoro, o $casar libera 💍');
    return;
  }
  const faltam = namoro.horasParaCasar(eu);
  if (faltam > 0) {
    await responder(sock, jid, msg, '⏳ Calma, apaixonado(a)! O casamento só libera depois de *1 dia de namoro* 💞\nFaltam *' + faltam + (faltam === 1 ? ' hora' : ' horas') + '* pra poder pedir. Confere com $relacionamento');
    return;
  }
  const deMencao = await resolverJidPessoa(sock, msg, idDoRemetente(msg, sock) || id);
  const paraMencao = await resolverJidPessoa(sock, msg, marcado);
  const res = await namoro.criarPedido(sock, msg, {
    tipo: 'casamento',
    deId: id, deNome: eu.nome || msg.pushName || 'Alguém', deMencao,
    paraId: idOutro, paraNome: outro.nome || 'Alguém', paraMencao,
    paraIds: idsOutro,
  });
  if (!res.ok) {
    const onde = jid.endsWith('@g.us') ? 'nesse grupo' : 'nessa conversa';
    const oQue = res.pendente && res.pendente.tipo === 'casamento' ? 'pedido de casamento' : 'pedido de namoro';
    await responder(sock, jid, msg, '💍 Já tem um ' + oQue + ' ' + onde + '! Espera a pessoa responder "sim" ou "não" (expira em 5 minutos).');
  }
 } };
