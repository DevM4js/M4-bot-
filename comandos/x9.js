// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $x9: conta tudo que aconteceu no grupo (entrou/saiu, removido,
// virou/perdeu ADM e quem promoveu, fechou/abriu, nome/foto/
// descrição...). $x9 on/off liga/desliga o registro (ADM/dono).
const { responder } = require('../utils/header');
const grupo = require('../utils/grupo');
const x9 = require('../utils/x9');
const config = require('../config');

function caixa(linhas) {
  return '╭━━━『 🕵️ X9 DO GRUPO 』━━━╮\n\n' +
    linhas.join('\n') +
    '\n\n╰━━━『 ☠️ M4 BOT • Vinícius (M4) 』━━━╯';
}

module.exports = {
  name: 'x9',
  aliases: ['fofoca', 'historico-grupo'],
  description: 'Conta tudo que aconteceu no grupo (entrou, saiu, virou ADM...)',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const p = config.prefix || '$';
    if (!jid.endsWith('@g.us')) {
      await responder(sock, jid, msg, caixa([
        '⚠️ O x9 é só dentro de um grupo, irmão!',
        'Entra no grupo e digita *' + p + 'x9* lá. 🕵️',
      ]));
      return;
    }
    const arg = String((args && args[0]) || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if (arg === 'limpar' || arg === 'apagar' || arg === 'zerar') {
      if (!await grupo.podeAdmin(sock, msg)) {
        await responder(sock, jid, msg,
          '🔒 Limpar o histórico do x9 é só ADM do grupo (ou o dono) 🛡️');
        return;
      }
      const quantos = x9.limpar(jid);
      await responder(sock, jid, msg, caixa([
        '🧹 Histórico do x9 limpo!',
        quantos + ' acontecimento(s) apagado(s) desse grupo.',
        'O registro continua ligado daqui pra frente. 🕵️',
      ]));
      return;
    }

    if (arg === 'on' || arg === 'off' || arg === 'ligar' || arg === 'desligar') {
      if (!await grupo.podeAdmin(sock, msg)) {
        await responder(sock, jid, msg,
          '🔒 Ligar/desligar o x9 é só ADM do grupo (ou o dono) 🛡️');
        return;
      }
      const ligar = arg === 'on' || arg === 'ligar';
      x9.setLigado(jid, ligar);
      await responder(sock, jid, msg, caixa(ligar
        ? ['✅ X9 ligado! Daqui pra frente eu conto tudo',
           'que acontecer nesse grupo. 🕵️🔥']
        : ['❌ X9 desligado. Não registro mais nada aqui',
           'até um ADM ligar com *' + p + 'x9 on*.']));
      return;
    }

    if (!x9.ligado(jid)) {
      await responder(sock, jid, msg, caixa([
        '❌ O x9 tá desligado nesse grupo.',
        'Um ADM liga com *' + p + 'x9 on*. 🕵️',
      ]));
      return;
    }

    const pedidos = parseInt(arg, 10);
    const quantos = pedidos > 0 ? Math.min(pedidos, 30) : 15;
    const todos = x9.eventos(jid);
    if (!todos.length) {
      await responder(sock, jid, msg, caixa([
        '🕵️ Ainda não vi nada acontecer por aqui, irmão!',
        '',
        'O x9 conta da atualização pra frente: quem entrar,',
        'sair, virar ADM, fechar o grupo... tudo aparece aqui.',
      ]));
      return;
    }
    const recentes = todos.slice(-quantos).reverse();
    const linhas = recentes.map((e) =>
      '┃ ' + x9.formatarHora(e.t) + ' — ' + e.texto);
    await responder(sock, jid, msg, caixa([
      '🕵️ *Últimos acontecimentos:*',
      '',
      ...linhas,
      '',
      '📌 Mostrando ' + recentes.length + ' de ' + todos.length +
        ' registrados (guardo os últimos ' + x9.LIMITE + ').',
      '📌 Ver mais: *' + p + 'x9 30* • Desligar: *' + p + 'x9 off* (ADM)',
      '📌 Limpar histórico: *' + p + 'x9 limpar* (ADM)',
    ]));
  },
};
