// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $simplesnacional <receita 12 meses>: aliquota do Anexo I (comercio).
const { responder } = require('../utils/header');
function numero(s) { return parseFloat(String(s || '').replace(/\./g, '').replace(',', '.')); }
function brl(n) { return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
// Anexo I: [limite RBT12, aliquota nominal, parcela a deduzir]
const FAIXAS = [
  [180000, 0.04, 0], [360000, 0.073, 5940], [720000, 0.095, 13860],
  [1800000, 0.107, 22500], [3600000, 0.143, 87300], [4800000, 0.19, 378000],
];
module.exports = { name: 'simplesnacional', aliases: ['simples','aliquotasimples'], description: 'Aliquota do Simples (Anexo I): $simplesnacional 300000',
 async run(sock, msg, args) {
  const rbt12 = numero(args[0]);
  if (!(rbt12 > 0)) { await responder(sock, msg.key.remoteJid, msg, '🧾 *SIMPLES NACIONAL (Anexo I — comércio)*\n━━━━━━━━━━━━━━━\nUse: $simplesnacional <receita dos últimos 12 meses>\nEx: $simplesnacional 300000'); return; }
  if (rbt12 > 4800000) { await responder(sock, msg.key.remoteJid, msg, '🧾 Receita acima de R$ 4,8 milhões/ano sai do Simples Nacional. Fala com um contador pra ver Lucro Presumido/Real.'); return; }
  const idx = FAIXAS.findIndex((f) => rbt12 <= f[0]);
  const [limite, nominal, deduzir] = FAIXAS[idx];
  const efetiva = (rbt12 * nominal - deduzir) / rbt12;
  await responder(sock, msg.key.remoteJid, msg, `🧾 *SIMPLES NACIONAL — ANEXO I*\n━━━━━━━━━━━━━━━\n💵 Receita 12 meses: ${brl(rbt12)}\n📌 Faixa ${idx + 1} (até ${brl(limite)})\n📊 Alíquota nominal: ${(nominal * 100).toFixed(1).replace('.', ',')}%\n✅ *Alíquota efetiva: ${(efetiva * 100).toFixed(2).replace('.', ',')}%*\n💰 Imposto médio mensal estimado: ${brl(rbt12 / 12 * efetiva)}\n━━━━━━━━━━━━━━━\nConta do Anexo I (comércio). Serviços caem nos Anexos III/V e mudam tudo — confirma com contador.`);
 } };
