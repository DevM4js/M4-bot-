// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'animaisemingles',aliases:[],description:'Vocabulário de animais em inglês',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *ANIMAIS EM INGLÊS*\n\n• cachorro = dog\n• gato = cat\n• pássaro = bird\n• peixe = fish\n• cavalo = horse\n• vaca = cow\n• porco = pig\n• galinha = chicken\n• pato = duck\n• leão = lion\n• elefante = elephant\n• macaco = monkey\n• cobra = snake\n• borboleta = butterfly\n• abelha = bee');
 } };
