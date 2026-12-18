// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $namorar @pessoa: manda o painel de pedido de namoro e a pessoa
// responde só "sim" ou "não", sem prefixo (só quem recebeu pode
// responder). Um pedido pendente por grupo, expira em 5 minutos.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const prem = require('../utils/premium');
const namoro = require('../utils/namoro');
const { jidMarcado, resolverJidPessoa } = require('../utils/mencao');
const { idDoRemetente, digitosDe, mesmoNumeroDigitos } = require('../utils/identidade');

module.exports = { name: 'namorar', aliases: ['namoro'], description: 'Pede alguém em namoro: $namorar @pessoa (a pessoa responde sim ou não)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const marcado = jidMarcado(msg);
  if (!marcado) { await responder(sock, jid, msg, '💞 Use: $namorar @pessoa\nMarca quem você quer pedir em namoro!'); return; }
  const { id, u: eu } = r.resolverConta(msg, sock);
  if (!eu) { await responder(sock, jid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const idsOutro = await prem.idsDaPessoa(sock, jid, marcado);
  const { id: idOutro, u: outro } = r.contaDeIds(idsOutro);
  if (idOutro === id || (id && idOutro && mesmoNumeroDigitos(digitosDe(id), digitosDe(idOutro)))) {
    await responder(sock, jid, msg, '😅 Namorar consigo mesmo não vale! Marca outra pessoa 💞'); return;
  }
  if (eu.conjuge) { await responder(sock, jid, msg, '💍 Você já é casado(a)! Pra namorar outra pessoa, primeiro $divorciar.'); return; }
  if (eu.namoro) { await responder(sock, jid, msg, '💞 Você já está namorando! Termine antes com $terminar pra pedir outra pessoa.'); return; }
  if (!outro) { await responder(sock, jid, msg, '😅 Essa pessoa ainda não tem conta. Ela precisa criar com $criarconta pra poder namorar.'); return; }
  if (outro.conjuge) { await responder(sock, jid, msg, '💍 Essa pessoa já é casada com outra pessoa! Respeita o casal 😄'); return; }
  if (outro.namoro) { await responder(sock, jid, msg, '💞 Essa pessoa já está namorando outra pessoa!'); return; }
  const deMencao = await resolverJidPessoa(sock, msg, idDoRemetente(msg, sock) || id);
  const paraMencao = await resolverJidPessoa(sock, msg, marcado);
  const res = await namoro.criarPedido(sock, msg, {
    tipo: 'namoro',
    deId: id, deNome: eu.nome || msg.pushName || 'Alguém', deMencao,
    paraId: idOutro, paraNome: outro.nome || 'Alguém', paraMencao,
    paraIds: idsOutro,
  });
  if (!res.ok) {
    const onde = jid.endsWith('@g.us') ? 'nesse grupo' : 'nessa conversa';
    const oQue = res.pendente && res.pendente.tipo === 'casamento' ? 'pedido de casamento' : 'pedido de namoro';
    await responder(sock, jid, msg, '💞 Já tem um ' + oQue + ' ' + onde + '! Espera a pessoa responder "sim" ou "não" (expira em 5 minutos).');
  }
 } };
