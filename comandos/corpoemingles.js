// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'corpoemingles',aliases:[],description:'Vocabulário de corpo em inglês',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *CORPO EM INGLÊS*\n\n• cabeça = head\n• cabelo = hair\n• olho = eye\n• nariz = nose\n• boca = mouth\n• orelha = ear\n• pescoço = neck\n• ombro = shoulder\n• braço = arm\n• mão = hand\n• dedo = finger\n• perna = leg\n• pé = foot\n• coração = heart');
 } };
