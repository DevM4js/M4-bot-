// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"cnh",aliases:["carteirademotorista"],description:"Categorias da CNH e sistema de pontos",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 await responder(sock,jid,msg,`🚗 *CNH — CATEGORIAS E PONTOS*\n━━━━━━━━━━━━━━━\n🏍️ *A* — moto e triciclo\n🚗 *B* — carro de passeio (até 3.500 kg, 8 passageiros)\n🚚 *C* — caminhão (acima de 3.500 kg)\n🚌 *D* — ônibus/van (mais de 8 passageiros)\n🚛 *E* — carreta e veículos com reboque pesado\n\n🎯 *Pontos e suspensão (12 meses):*\n• Sem infração gravíssima: suspende com *40 pontos*\n• Com 1 gravíssima: *30 pontos*\n• Com 2+ gravíssimas: *20 pontos*\n• Motorista profissional (EAR): limite de 40 pontos\n\n📅 *Validade:* 10 anos (até 49 anos) • 5 anos (50–69) • 3 anos (70+)\n🆕 *PPD:* primeiro ano é permissão — infração grave/gravíssima ou reincidência em média faz perder e recomeçar.\n\n💡 Consulta pontos e multas no app Carteira Digital de Trânsito (CDT), de graça.`);
 } };
