// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"salariominimo",aliases:["minimo"],description:"Valor e histórico do salário mínimo",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 await responder(sock,jid,msg,`💵 *SALÁRIO MÍNIMO NO BRASIL*\n━━━━━━━━━━━━━━━\n📌 Referência 2026: *R$ 1.621,00*/mês\n• Por dia: R$ 54,04\n• Por hora (220h): R$ 7,37\n\n📈 *Histórico recente:*\n2020 — R$ 1.045\n2021 — R$ 1.100\n2022 — R$ 1.212\n2023 — R$ 1.320\n2024 — R$ 1.412\n2025 — R$ 1.518\n2026 — R$ 1.621\n\n💡 O reajuste anual segue inflação (INPC) + crescimento do PIB de 2 anos antes. O valor novo vale a partir de janeiro — confere o ano vigente no Diário Oficial.\n🧮 Quer saber quanto sobra? Usa $inss 1621 e $irpf 1621.`);
 } };
