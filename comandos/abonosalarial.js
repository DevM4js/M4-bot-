// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $abonosalarial <meses> [salario medio]: valor do PIS/PASEP.
const { responder } = require('../utils/header');
function numero(s) { return parseFloat(String(s || '').replace(/\./g, '').replace(',', '.')); }
function brl(n) { return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
const SALARIO_MINIMO = 1621; // referencia 2026 (Decreto 12.797/2025)
module.exports = { name: 'abonosalarial', aliases: ['pis','abono','pispasep'], description: 'Valor do abono salarial PIS: $abonosalarial <meses>',
 async run(sock, msg, args) {
  const meses = parseInt(args[0]);
  const salarioMedio = numero(args[1]);
  if (!(meses >= 1 && meses <= 12)) { await responder(sock, msg.key.remoteJid, msg, '💵 *ABONO SALARIAL (PIS/PASEP)*\n━━━━━━━━━━━━━━━\nUse: $abonosalarial <meses trabalhados no ano-base> [salário médio]\nEx: $abonosalarial 12 1800'); return; }
  const valor = SALARIO_MINIMO * (meses / 12);
  let aviso = '';
  if (salarioMedio > 0 && salarioMedio > SALARIO_MINIMO * 2) aviso = '\n⚠️ Salário médio acima de 2 salários mínimos: pela regra, *não tem direito* ao abono.';
  await responder(sock, msg.key.remoteJid, msg, `💵 *ABONO SALARIAL (PIS/PASEP)*\n━━━━━━━━━━━━━━━\n🗓️ Meses trabalhados: ${meses}\n💰 Valor estimado: *${brl(valor)}*${aviso}\n━━━━━━━━━━━━━━━\nRegras: cadastro no PIS/PASEP há 5+ anos, salário médio de até 2 mínimos, mínimo 30 dias trabalhados no ano-base e dados informados pelo empregador. Referência: salário mínimo de ${brl(SALARIO_MINIMO)} (2026).`);
 } };
