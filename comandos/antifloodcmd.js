// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $antifloodcmd          -> painel com estado e como funciona
// $antifloodcmd on/off   -> liga/desliga (ADM/dono no grupo;
//                           dono no PV muda o padrão global)
// $antifloodcmd 3 5      -> limite 3 comandos, bloqueio de 5 min
// Rajada: mais comandos que o limite em 8 segundos bloqueia só
// a pessoa pelo tempo configurado, com um aviso só. Dono e ADM
// são isentos; voto e sim/não nunca são bloqueados.
const { responder } = require('../utils/header');
const antifloodcmd = require('../utils/antifloodcmd');
const grupo = require('../utils/grupo');
const config = require('../config');
module.exports = { name: 'antifloodcmd', aliases: ['antifloodcomando'], description: 'Anti-flood de comandos por pessoa (so ADM)',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const ehGrupo = jid.endsWith('@g.us');
  const p = config.prefix || '$';
  const cfg = antifloodcmd.config(ehGrupo ? jid : null);
  const painel = () =>
    `╭━━━『 ⏳ ANTI-FLOOD DE COMANDO 』━━━╮\n` +
    `┃ Estado: ${cfg.on ? '✅ ligado' : '❌ desligado'}${ehGrupo ? '' : ' (global)'}\n` +
    `┃ Limite: ${cfg.limite} comandos em 8s\n` +
    `┃ Bloqueio: ${cfg.minutos} min só pra quem floodar\n` +
    `┃ Grupo: até 5 pessoas por vez (10s)\n` +
    `╰━━━━━━━━━━━━━━╯\n\n` +
    `Quem mandar o ${cfg.limite + 1}º comando em menos de 8 segundos fica ${cfg.minutos} min sem comando (1 aviso só, depois silêncio). Uso espaçado não bloqueia. Se mais de 5 pessoas usarem comando ao mesmo tempo, quem passar espera a janela de 10s virar (sem punição). Dono e ADM são isentos e não contam nas 5 vagas.\n\n` +
    `${p}antifloodcmd on — liga\n` +
    `${p}antifloodcmd off — desliga\n` +
    `${p}antifloodcmd 3 5 — limite 3, bloqueio de 5 min`;
  const a = (args || []).map(x => String(x).toLowerCase());
  if (!a.length) { await responder(sock, jid, msg, painel()); return; }
  const pode = ehGrupo ? await grupo.podeAdmin(sock, msg) : grupo.ehDono(msg, sock);
  if (!pode) {
    await responder(sock, jid, msg, ehGrupo
      ? '🔒 Só ADM do grupo (ou o dono) pode mudar o anti-flood de comando.'
      : '🔒 No PV só o dono muda o anti-flood de comando global.');
    return;
  }
  if (a[0] === 'on' || a[0] === 'off') {
    antifloodcmd.setConfig(ehGrupo ? jid : null, { on: a[0] === 'on' });
    await responder(sock, jid, msg, a[0] === 'on'
      ? `⏳ Anti-flood de comando ligado! ${cfg.limite} comandos em 8s passam, o ${cfg.limite + 1}º bloqueia a pessoa por ${cfg.minutos} min.`
      : '⏳ Anti-flood de comando desligado.');
    return;
  }
  const limite = parseInt(a[0], 10);
  const minutos = parseInt(a[1], 10);
  if (Number.isFinite(limite) && limite >= 1 && limite <= 10 && Number.isFinite(minutos) && minutos >= 1 && minutos <= 60) {
    antifloodcmd.setConfig(ehGrupo ? jid : null, { on: true, limite, minutos });
    await responder(sock, jid, msg, `⏳ Anti-flood de comando ajustado: ${limite} comandos em 8s passam, o ${limite + 1}º bloqueia por ${minutos} min.`);
    return;
  }
  await responder(sock, jid, msg, painel());
 } };
