// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'viagemjapones',aliases:[],description:'Frases de viagem em japonês com tradução',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✈️ *VIAGEM: JAPONÊS*\n\n• Konnichiwa (こんにちは) = Olá\n• Ohayō (おはよう) = Bom dia\n• Onegaishimasu (お願いします) = Por favor\n• Arigatō (ありがとう) = Obrigado(a)\n• Sumimasen (すみません) = Com licença/desculpa\n• Toire wa doko desu ka? = Onde fica o banheiro?\n• Ikura desu ka? = Quanto custa?\n• Wakarimasen (分かりません) = Não entendi\n• Tasukete kudasai = Pode me ajudar?\n• Okaikei onegaishimasu = A conta, por favor');
 } };
