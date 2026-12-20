// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'sistemadigestorio',aliases:[],description:'Sistema digestório: caminho do alimento',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🍽️ *SISTEMA DIGESTÓRIO*\n\nBoca (mastigação + saliva) → faringe → esôfago → estômago (suco gástrico) → intestino delgado (absorve nutrientes, com ajuda de fígado/bile e pâncreas) → intestino grosso (absorve água) → reto/ânus.\n_O intestino delgado desenrolado tem cerca de 6 metros._');
 } };
