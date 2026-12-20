// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'coresemingles',aliases:[],description:'Vocabulário de cores em inglês',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *CORES EM INGLÊS*\n\n• vermelho = red\n• azul = blue\n• verde = green\n• amarelo = yellow\n• preto = black\n• branco = white\n• rosa = pink\n• roxo = purple\n• laranja = orange\n• marrom = brown\n• cinza = gray\n• dourado = gold\n• prateado = silver');
 } };
