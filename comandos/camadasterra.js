// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'camadasterra',aliases:[],description:'Camadas internas da Terra',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🌍 *CAMADAS DA TERRA*\n\n*Crosta*: camada fina onde vivemos (5–70 km), dividida em placas tectônicas.\n*Manto*: rocha quente e pastosa (~2.900 km); seu movimento empurra as placas.\n*Núcleo externo*: ferro e níquel líquidos; gera o campo magnético.\n*Núcleo interno*: esfera sólida de ferro/níquel, ~5.400 °C — quase a superfície do Sol.');
 } };
