// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $gasolina <preco gasolina> <preco etanol>: qual compensa (regra 70%).
const { responder } = require('../utils/header');
function numero(s) { return parseFloat(String(s || '').replace(',', '.')); }
function brl(n) { return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
module.exports = { name: 'gasolina', aliases: ['etanolougasolina','gasolinaouetanol','combustivelvale'], description: 'Etanol ou gasolina: $gasolina 5,89 3,79',
 async run(sock, msg, args) {
  const gas = numero(args[0]);
  const eta = numero(args[1]);
  if (!(gas > 0) || !(eta > 0)) { await responder(sock, msg.key.remoteJid, msg, '⛽ *ETANOL OU GASOLINA?*\n━━━━━━━━━━━━━━━\nUse: $gasolina <preço da gasolina> <preço do etanol>\nEx: $gasolina 5,89 3,79'); return; }
  const razao = eta / gas;
  const limite = gas * 0.7;
  const veredito = razao <= 0.7
    ? '🌱 *ETANOL compensa!* Tá abaixo de 70% do preço da gasolina.'
    : '⛽ *GASOLINA compensa!* O etanol tá acima de 70% do preço dela.';
  await responder(sock, msg.key.remoteJid, msg, `⛽ *ETANOL OU GASOLINA?*\n━━━━━━━━━━━━━━━\n⛽ Gasolina: ${brl(gas)}/L\n🌱 Etanol: ${brl(eta)}/L\n📊 Etanol custa ${(razao * 100).toFixed(0)}% da gasolina\n🎯 Etanol só vale até ${brl(limite)}/L\n\n${veredito}\n━━━━━━━━━━━━━━━\nRegra dos 70%: o etanol rende ~30% menos por litro na maioria dos carros flex.`);
 } };
