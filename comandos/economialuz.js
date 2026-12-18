// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"economialuz",aliases:["economizarluz"],description:"Dicas de economia de energia com números",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 await responder(sock,jid,msg,`⚡ *ECONOMIA DE ENERGIA*\n━━━━━━━━━━━━━━━\n❄️ Ar-condicionado: cada 1°C a mais no termostato = ~8% menos consumo. 23–24°C é o ponto ideal.\n🚿 Chuveiro elétrico: 15 → 8 min corta quase metade — é o maior vilão da conta (5.500W!).\n💡 Trocar lâmpada incandescente por LED: 85% menos consumo.\n🧊 Geladeira: borracha vedando bem + não abrir à toa. Geladeira velha pode gastar o dobro.\n📺 Stand-by (TV, micro, carregador na tomada): até 10% da conta em algumas casas.\n👕 Ferro e máquina: junta a roupa da semana e usa de uma vez.\n☀️ Aproveita luz natural e ventila antes de ligar o ar.\n\n🧮 Chuveiro 5.500W × 15 min/dia ≈ 41 kWh/mês ≈ R$ 35 só de banho.\n💡 Calcula a sua: $contadeluz 250 (250 kWh no mês)`);
 } };
