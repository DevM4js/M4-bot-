// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'viagemitaliano',aliases:[],description:'Frases de viagem em italiano com tradução',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✈️ *VIAGEM: ITALIANO*\n\n• Ciao! = Olá/Tchau\n• Buongiorno = Bom dia\n• Per favore = Por favor\n• Grazie = Obrigado(a)\n• Scusi = Com licença\n• Dov\'è il bagno? = Onde fica o banheiro?\n• Quanto costa? = Quanto custa?\n• Non capisco = Não entendi\n• Può aiutarmi? = Pode me ajudar?\n• Il conto, per favore = A conta, por favor');
 } };
