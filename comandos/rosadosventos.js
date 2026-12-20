// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'rosadosventos',aliases:[],description:'Pontos cardeais e colaterais',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🧭 *ROSA DOS VENTOS*\n\nCardeais: *Norte (N), Sul (S), Leste (E), Oeste (O)*.\nColaterais: Nordeste (NE), Sudeste (SE), Sudoeste (SO), Noroeste (NO).\nSubcolaterais: NNE, ENE, ESE, SSE, SSO, OSO, ONO, NNO.\n_O Sol nasce aproximadamente a leste e se põe a oeste; de costas pro nascer do sol, o norte fica à sua direita._');
 } };
