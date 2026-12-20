// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'escalaph',aliases:[],description:'Escala de pH: ácido, neutro e básico',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🧪 *ESCALA DE pH (0 a 14)*\n\n*0–6 ácido*: suco de limão (~2), vinagre (~3), café (~5).\n*7 neutro*: água pura.\n*8–14 básico/alcalino*: bicarbonato (~8), sabão (~10), água sanitária (~12).\n_Cada ponto da escala é 10× mais ácido/básico que o anterior (escala logarítmica)._');
 } };
