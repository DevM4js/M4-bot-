// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"wifi",aliases:["sinalwifi"],description:"Dicas pra melhorar o sinal do Wi-Fi",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 await responder(sock,jid,msg,`📶 *WI-FI SEM TRAVAR*\n━━━━━━━━━━━━━━━\n📍 *Posição é tudo:* roteador no meio da casa, no alto, longe de parede grossa, espelho e aquário.\n🚪 *Portas e paredes* derrubam o sinal — cada parede de concreto corta ~50%.\n📻 *2,4 GHz vs 5 GHz:* 5 GHz é mais rápido mas alcança menos; 2,4 GHz atravessa parede melhor. Usa os dois!\n🔄 *Reinicia* o roteador 1x por semana (tira da tomada 30s).\n📺 *Longe de interferência:* micro-ondas, babá eletrônica e Bluetooth brigam na faixa 2,4 GHz.\n🏠 *Casa grande:* repetidor no meio do caminho (não no cômodo sem sinal!) ou rede mesh.\n🔐 *Senha forte* e WPA2/WPA3: vizinho pendurado rouba sua velocidade.\n⬆️ *Firmware atualizado* no app/site do roteador.\n\n💡 Testa a velocidade perto do roteador: se lá já tá ruim, o problema é o plano/provedor, não o sinal.`);
 } };
