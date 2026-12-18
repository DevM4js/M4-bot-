// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// M4 BOT - CONFIGURACAO
// Preencha o NOME DO BOT e o AUTOR aqui OU no arquivo .env
// NOME DO BOT: [COLOCA O NOME DO BOT AQUI]
// AUTOR DO BOT: [COLOCA TEU NOME AQUI]
require('dotenv').config();
const fs = require('fs');
let saved = {};
try { saved = JSON.parse(fs.readFileSync(require('path').join(__dirname,'database','config.json'),'utf-8')); } catch(e) {}
// Numero do dono: aceita curto (so DDD+numero, completa o 55).
// Placeholder tipo 55xxxxxxxxxxx ou numero curto demais = nao configurado.
function limparNumero(bruto) {
  const s = String(bruto || '').trim();
  if (!s || /[a-zA-Z]/.test(s)) return '';
  const d = s.replace(/[^0-9]/g, '');
  if (d.length === 10 || d.length === 11) return '55' + d;
  if (d.length >= 12 && d.length <= 15) return d;
  return '';
}
module.exports = {
  // Nome salvo pelo $mudarnome (database/config.json) manda: e o nome
  // que esta no perfil do WhatsApp e nos menus. Sem ele, vale o .env.
  botName: saved.botName || process.env.BOT_NAME || 'M4 BOT',
  author: process.env.BOT_AUTHOR || 'Vinícius',
  nickname: process.env.BOT_NICKNAME || 'M4',
  get watermark() { return '© ' + this.botName; },
  prefix: saved.prefix || process.env.PREFIX || '$',
  ownerNumber: limparNumero(process.env.OWNER_NUMBER),
  owners: saved.owners || [],
  botNumber: process.env.BOT_NUMBER || '',
  usePairing: (process.env.USE_PAIRING || 'true') === 'true',
  sessionFolder: 'session',
};
