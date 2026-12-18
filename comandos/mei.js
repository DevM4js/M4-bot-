// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mei [comercio|servico|ambos]: valor do DAS mensal do MEI.
const { responder } = require('../utils/header');
function brl(n) { return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
module.exports = { name: 'mei', aliases: ['dasmei','das','microempreendedor'], description: 'Valor do DAS do MEI: $mei comercio',
 async run(sock, msg, args) {
  const tipo = String(args[0] || '').toLowerCase();
  const inss = 75.90; // 5% do salario minimo 2025 (R$ 1.518)
  const valores = {
    comercio: { rotulo: 'Comércio/indústria (INSS + ICMS)', total: inss + 1 },
    servico: { rotulo: 'Serviços (INSS + ISS)', total: inss + 5 },
    ambos: { rotulo: 'Comércio + serviços (INSS + ICMS + ISS)', total: inss + 6 },
  };
  const escolhido = valores[tipo];
  if (escolhido) {
    await responder(sock, msg.key.remoteJid, msg, `🧾 *DAS DO MEI*\n━━━━━━━━━━━━━━━\n📌 ${escolhido.rotulo}\n💰 *${brl(escolhido.total)} por mês*\n🗓️ Vence todo dia 20.\n━━━━━━━━━━━━━━━\nReferência 2025. Paga no Portal do Empreendedor ou app MEI.`);
    return;
  }
  await responder(sock, msg.key.remoteJid, msg, `🧾 *DAS DO MEI (2025)*\n━━━━━━━━━━━━━━━\n🛒 Comércio/indústria: *${brl(valores.comercio.total)}/mês*\n🛠️ Serviços: *${brl(valores.servico.total)}/mês*\n🔀 Comércio + serviços: *${brl(valores.ambos.total)}/mês*\n🗓️ Vence todo dia 20.\n━━━━━━━━━━━━━━━\nLimite de faturamento do MEI: R$ 81 mil/ano. Declaração anual (DASN) até 31 de maio.`);
 } };
