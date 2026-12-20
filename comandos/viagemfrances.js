// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'viagemfrances',aliases:[],description:'Frases de viagem em francês com tradução',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✈️ *VIAGEM: FRANCÊS*\n\n• Bonjour ! = Olá/Bom dia\n• Merci = Obrigado(a)\n• S\'il vous plaît = Por favor\n• Excusez-moi = Com licença\n• Où sont les toilettes ? = Onde fica o banheiro?\n• Combien ça coûte ? = Quanto custa?\n• Je ne comprends pas = Não entendi\n• Pouvez-vous m\'aider ? = Pode me ajudar?\n• L\'addition, s\'il vous plaît = A conta, por favor\n• Au revoir = Tchau');
 } };
