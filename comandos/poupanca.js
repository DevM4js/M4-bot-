// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $poupanca <valor> [meses]: quanto rende guardado na poupanca.
const { responder } = require('../utils/header');
function numero(s) { return parseFloat(String(s || '').replace(/\./g, '').replace(',', '.')); }
function brl(n) { return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
module.exports = { name: 'poupanca', aliases: ['rendimentopoupanca','guardardinheiro'], description: 'Rendimento da poupanca: $poupanca 1000 12',
 async run(sock, msg, args) {
  const valor = numero(args[0]);
  const meses = Math.min(600, Math.max(1, parseInt(args[1]) || 12));
  if (!(valor > 0)) { await responder(sock, msg.key.remoteJid, msg, '🐷 *POUPANÇA*\n━━━━━━━━━━━━━━━\nUse: $poupanca <valor> [meses]\nEx: $poupanca 1000 12'); return; }
  const taxaMes = 0.005; // 0,5% ao mes + TR (regra com Selic acima de 8,5%)
  const final = valor * Math.pow(1 + taxaMes, meses);
  await responder(sock, msg.key.remoteJid, msg, `🐷 *POUPANÇA*\n━━━━━━━━━━━━━━━\n💵 Guardado: ${brl(valor)}\n🗓️ Tempo: ${meses} ${meses === 1 ? 'mês' : 'meses'}\n📈 Rendimento estimado: *${brl(final - valor)}*\n💰 Total no fim: *${brl(final)}*\n━━━━━━━━━━━━━━━\nConta com 0,5% ao mês (regra atual da poupança, sem a TR). CDB e Tesouro Selic costumam render mais — confere no $selic.`);
 } };
