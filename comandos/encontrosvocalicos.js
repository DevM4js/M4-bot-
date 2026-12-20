// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'encontrosvocalicos',aliases:[],description:'Ditongo, tritongo e hiato',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *ENCONTROS VOCÁLICOS*\n\n*Ditongo*: 2 vogais na mesma sílaba — pai, céu, muito (crescente: sé-rie, água)\n*Tritongo*: 3 vogais na mesma sílaba — Pa-ra-guai, i-guais\n*Hiato*: vogais em sílabas separadas — sa-ú-de, vo-o, ba-ú\n_Encontro consonantal é outra coisa: prato (pr), bloco (bl) na mesma sílaba; ritmo (tm) em sílabas separadas._');
 } };
