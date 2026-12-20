// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'viagemespanhol',aliases:[],description:'Frases de viagem em espanhol com tradução',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✈️ *VIAGEM: ESPANHOL*\n\n• ¡Hola! = Olá!\n• Buenos días = Bom dia\n• Por favor = Por favor\n• Gracias = Obrigado(a)\n• Perdón = Com licença/desculpa\n• ¿Dónde está el baño? = Onde fica o banheiro?\n• ¿Cuánto cuesta? = Quanto custa?\n• No entiendo = Não entendi\n• ¿Puede ayudarme? = Pode me ajudar?\n• La cuenta, por favor = A conta, por favor');
 } };
