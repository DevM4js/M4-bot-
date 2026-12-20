// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'viagemalemao',aliases:[],description:'Frases de viagem em alemão com tradução',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✈️ *VIAGEM: ALEMÃO*\n\n• Hallo! = Olá!\n• Guten Morgen = Bom dia\n• Bitte = Por favor\n• Danke = Obrigado(a)\n• Entschuldigung = Com licença/desculpa\n• Wo ist die Toilette? = Onde fica o banheiro?\n• Wie viel kostet das? = Quanto custa?\n• Ich verstehe nicht = Não entendi\n• Können Sie mir helfen? = Pode me ajudar?\n• Die Rechnung, bitte = A conta, por favor');
 } };
