// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'sistemanervoso',aliases:[],description:'Sistema nervoso central e periférico',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🧠 *SISTEMA NERVOSO*\n\n*Central*: encéfalo (cérebro, cerebelo, tronco) + medula espinhal. Comanda e interpreta.\n*Periférico*: nervos que ligam o centro ao corpo (sensitivos trazem, motores levam ordens).\nO neurônio é a célula do sistema; o sinal passa por sinapses (químicas, com neurotransmissores).\n_Reflexo (tirar a mão do quente) é tão rápido porque a medula responde antes do cérebro._');
 } };
