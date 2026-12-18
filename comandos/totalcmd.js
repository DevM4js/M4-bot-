// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $totalcmd: mostra o total de comandos que o bot tem, contando
// de verdade os arquivos da pasta comandos na hora de responder.
const { responder } = require('../utils/header');
const config = require('../config');
const fs = require('fs');
const path = require('path');

module.exports = {
  name: 'totalcmd',
  aliases: ['totalcomandos', 'quantoscmd'],
  description: 'Mostra o total de comandos do bot',
  async run(sock, msg) {
    let total = 0;
    try {
      total = fs.readdirSync(__dirname).filter(f => f.endsWith('.js')).length;
    } catch (e) {}

    let versao = '';
    try { versao = require('../package.json').version; } catch (e) {}

    const linhas = [];
    linhas.push(`╭━━━『 ☠️ ${config.botName} ☠️ 』━━━╮`);
    linhas.push('');
    linhas.push('🧩 *TOTAL DE COMANDOS*');
    linhas.push('');
    linhas.push(`📦 São *${total.toLocaleString('pt-BR')} comandos* no total! 🔥`);
    if (versao) linhas.push(`📟 Versão: ${versao}`);
    linhas.push(`⌨️ Prefixo: ${config.prefix}`);
    linhas.push('');
    linhas.push(`Pra ver tudo, manda ${config.prefix}menu 👊`);
    linhas.push('');
    linhas.push(`╰━━━『 ☠️ ${config.botName} • ${config.author} (${config.nickname}) 』━━━╯`);

    await responder(sock, msg.key.remoteJid, msg, linhas.join('\n'));
  },
};
