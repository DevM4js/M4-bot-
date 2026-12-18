// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $rescisao <salario> <meses> [pedido|acordo]: estimativa da rescisao.
const { responder } = require('../utils/header');
function numero(s) { return parseFloat(String(s || '').replace(/\./g, '').replace(',', '.')); }
function brl(n) { return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
module.exports = { name: 'rescisao', aliases: ['calculorescisao','verbasrescisorias','acerto'], description: 'Estima a rescisao: $rescisao 2000 24',
 async run(sock, msg, args) {
  const salario = numero(args[0]);
  const meses = parseInt(args[1]);
  const tipo = String(args[2] || '').toLowerCase();
  if (!(salario > 0) || !(meses > 0)) { await responder(sock, msg.key.remoteJid, msg, '🧾 *RESCISÃO (estimativa)*\n━━━━━━━━━━━━━━━\nUse: $rescisao <salário> <meses trabalhados>\nEx: $rescisao 2000 24\n\nDemissão sem justa causa é o padrão. Se você pediu pra sair: $rescisao 2000 24 pedido'); return; }
  const anos = Math.floor(meses / 12);
  const mesesAno = meses % 12 || 12;
  const decimo = salario * (mesesAno / 12);
  const ferias = salario * (mesesAno / 12) * (4 / 3);
  const fgts = salario * 0.08 * meses;
  let aviso = 0, multa = 0, rotulo = 'demissão sem justa causa';
  if (tipo === 'pedido') { rotulo = 'pedido de demissão'; }
  else if (tipo === 'acordo') { rotulo = 'acordo (art. 484-A)'; aviso = salario * 0.5; multa = fgts * 0.2; }
  else { aviso = salario * ((30 + Math.min(60, anos * 3)) / 30); multa = fgts * 0.4; }
  const total = decimo + ferias + aviso + multa;
  await responder(sock, msg.key.remoteJid, msg, `🧾 *RESCISÃO — ESTIMATIVA*\n━━━━━━━━━━━━━━━\n💼 Salário: ${brl(salario)} | Tempo: ${meses} meses\n📌 Tipo: ${rotulo}\n\n🎄 13º proporcional: ${brl(decimo)}\n🏖️ Férias proporcionais + 1/3: ${brl(ferias)}${aviso ? '\n📣 Aviso prévio: ' + brl(aviso) : ''}${multa ? '\n🏦 Multa do FGTS: ' + brl(multa) : ''}\n💰 *Total estimado: ${brl(total)}*\n━━━━━━━━━━━━━━━\nSaldo de FGTS acumulado no período: ~${brl(fgts)}${tipo === 'pedido' ? ' (no pedido de demissão, não saca)' : ' (saca junto)'}.\nEstimativa simples: não conta saldo de salário do mês, férias vencidas, descontos de INSS/IR nem convenção da categoria.`);
 } };
