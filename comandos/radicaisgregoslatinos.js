// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'radicaisgregoslatinos',aliases:[],description:'Radicais gregos e latinos que formam palavras',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🏛️ *RADICAIS GREGOS/LATINOS*\n\n*bio* (vida): biologia, biografia\n*geo* (terra): geografia, geologia\n*hidro* (água): hidrelétrica, hidratar\n*tele* (longe): televisão, telefone\n*micro* (pequeno) × *macro* (grande)\n*auto* (próprio): automóvel, autobiografia\n*fono* (som): fone, microfone\n*grafia* (escrita): ortografia, caligrafia\n*crono* (tempo): cronômetro, crônico\n*demo* (povo): democracia, demografia');
 } };
