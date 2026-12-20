// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'viagemingles',aliases:[],description:'Frases de viagem em inglês com tradução',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✈️ *VIAGEM: INGLÊS*\n\n• Hello! = Olá!\n• Good morning = Bom dia\n• Please = Por favor\n• Thank you = Obrigado(a)\n• Excuse me = Com licença\n• Where is the bathroom? = Onde fica o banheiro?\n• How much is it? = Quanto custa?\n• I don\'t understand = Não entendi\n• Can you help me? = Pode me ajudar?\n• The check, please = A conta, por favor');
 } };
