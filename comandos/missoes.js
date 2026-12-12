// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $missoes: missões diárias com progresso real; $missoes resgatar
// pega moedas + XP RPG das completas. Reseta todo dia.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
module.exports = { name: 'missoes', aliases: ['missao', 'quest', 'missões'], description: 'Missões diárias do RPG: $missoes | $missoes resgatar',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, 'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  const lista = missoes.estado(u);
  if ((args[0] || '').toLowerCase() === 'resgatar') {
    const prontas = lista.filter(m => m.completa && !m.resgatada);
    if (!prontas.length) {
      const faltam = lista.filter(m => !m.completa).length;
      await responder(sock, jid, msg, faltam ? `🎯 Nenhuma missão completa pra resgatar ainda. Faltam ${faltam} — confere no $missoes!` : '🎁 Você já resgatou tudo hoje. Volta amanhã, guerreiro!');
      return;
    }
    let moedas = 0, xp = 0;
    for (const m of prontas) { u.missoes.resgatadas[m.id] = true; moedas += m.moedas; xp += m.xp; }
    const credito = r.creditar(u, moedas);
    r.save(id, u);
    const depois = r.addXP(id, xp);
    await responder(sock, jid, msg, `🎁 *RECOMPENSAS RESGATADAS!*\n${vida.SEP}\n${prontas.map(m => `${m.emoji} ${m.texto} ✅`).join('\n')}\n💰 +${credito.credito} moedas na carteira • ✨ +${xp} XP RPG${depois.subiu ? `\n🎉 SUBIU PRO NÍVEL RPG ${depois.level}!` : ''}${r.avisoTeto(credito)}`);
    return;
  }
  const linhas = lista.map(m => `${m.resgatada ? '🎁' : m.completa ? '✅' : '⬜'} ${m.emoji} ${m.texto} — *${m.progresso}/${m.alvo}*\n    ${m.comando} • recompensa: ${m.moedas} moedas + ${m.xp} XP RPG${m.resgatada ? ' (resgatada)' : m.completa ? ' (pronta pra resgatar!)' : ''}`).join('\n');
  const prontas = lista.some(m => m.completa && !m.resgatada);
  await responder(sock, jid, msg, `🎯 *MISSÕES DIÁRIAS* (${missoes.hojeSP().split('-').reverse().join('/')})\n${vida.SEP}\n${linhas}\n${vida.SEP}\n${prontas ? '🎁 Tem recompensa pronta: $missoes resgatar' : 'Completa jogando e resgata com $missoes resgatar'}\n🔄 Reseta todo dia à meia-noite.`);
 } };
