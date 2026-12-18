// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"economiaagua",aliases:["economizaragua"],description:"Dicas de economia de água com números",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 await responder(sock,jid,msg,`💧 *ECONOMIA DE ÁGUA*\n━━━━━━━━━━━━━━━\n🚿 Banho de 15 → 5 min: economiza ~90 litros/dia\n🚰 Fechar a torneira ao escovar os dentes: ~12 litros/dia\n🍽️ Ensaboar a louça com a torneira fechada: até 100 litros por lavagem\n👕 Máquina de lavar só cheia: cada ciclo gasta 100–200 litros\n🚽 Descarga com válvula regulada/caixa acoplada: metade do gasto\n💧 Torneira pingando 1 gota/segundo: *1.000+ litros/mês* jogados fora!\n🪣 Lavar calçada/carro com balde em vez de mangueira: até 300 litros a menos\n🌧️ Água da chuva pra planta e quintal: grátis\n\n🧮 Uma família de 4 que corta 20% do consumo economiza ~3.000 litros/mês — aparece direto na conta.\n💡 Vê sua conta: $contadeagua 15 (15 m³ no mês)`);
 } };
