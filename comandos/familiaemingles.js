// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'familiaemingles',aliases:[],description:'Vocabulário de família em inglês',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *FAMÍLIA EM INGLÊS*\n\n• mãe = mother\n• pai = father\n• irmão = brother\n• irmã = sister\n• filho = son\n• filha = daughter\n• avô = grandfather\n• avó = grandmother\n• tio = uncle\n• tia = aunt\n• primo/prima = cousin\n• bebê = baby\n• marido = husband\n• esposa = wife');
 } };
